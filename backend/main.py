from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict


app = FastAPI(title="Endless Escape API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Game(BaseModel):
    id: int
    slug: str
    title: str
    category: str
    players: str
    rating: float


class ModeInfo(BaseModel):
    key: str
    title: str
    description: str
    difficulty: str


class LeaderboardEntry(BaseModel):
    rank: int
    name: str
    score: int
    country: str


class LeaderboardSubmit(BaseModel):
    name: str
    score: int
    country: str


class ModeResponse(BaseModel):
    mode: ModeInfo
    games: List[Game]


# --- In-memory data mirroring frontend ---

GAMES: List[Game] = [
    Game(id=1, slug="memory-maze", title="Memory Maze", category="Educational", players="1.2K", rating=4.8),
    Game(id=2, slug="number-rush", title="Number Rush", category="Educational", players="2.5K", rating=4.9),
    Game(id=3, slug="world-explorer", title="World Explorer", category="Educational", players="1.8K", rating=4.7),
    Game(id=4, slug="word-warrior", title="Word Warrior", category="Educational", players="3.1K", rating=4.9),
    Game(id=5, slug="logic-legends", title="Logic Legends", category="Educational", players="1.6K", rating=4.8),
    Game(id=6, slug="rhythm-reactor", title="Rhythm Reactor", category="Fun", players="4.2K", rating=5.0),
    Game(id=7, slug="color-chaos", title="Color Chaos", category="Fun", players="3.7K", rating=4.9),
]

MODES_BY_GAME: Dict[str, List[str]] = {
    "memory-maze": ["survival", "time-trial"],
    "number-rush": ["survival", "time-trial", "nightmare"],
    "world-explorer": ["survival"],
    "word-warrior": ["time-trial", "nightmare"],
    "logic-legends": ["nightmare"],
    "rhythm-reactor": ["survival", "time-trial"],
    "color-chaos": ["time-trial", "nightmare"],
}

MODE_INFO: Dict[str, ModeInfo] = {
    "survival": ModeInfo(
        key="survival",
        title="Survival Mode",
        description="Endure endless waves with 3 lives. Collect power-ups and survive as long as possible!",
        difficulty="Medium",
    ),
    "time-trial": ModeInfo(
        key="time-trial",
        title="Time Trial Mode",
        description="Race against the clock! Complete challenges before time runs out for maximum scores.",
        difficulty="Hard",
    ),
    "nightmare": ModeInfo(
        key="nightmare",
        title="Nightmare Mode",
        description="Ultimate challenge with permadeath. Only the most skilled players survive this extreme difficulty!",
        difficulty="Extreme",
    ),
}

LEADERBOARD: List[LeaderboardEntry] = [
    LeaderboardEntry(rank=1, name="EcoWarrior01", score=9820, country="India"),
    LeaderboardEntry(rank=2, name="GreenGuardian", score=9650, country="Canada"),
    LeaderboardEntry(rank=3, name="PlanetProtector", score=9485, country="Germany"),
    LeaderboardEntry(rank=4, name="RecycleRider", score=9300, country="Brazil"),
    LeaderboardEntry(rank=5, name="SolarSeeker", score=9215, country="Japan"),
    LeaderboardEntry(rank=6, name="WaterSaver", score=9100, country="Kenya"),
    LeaderboardEntry(rank=7, name="CarbonCutter", score=8990, country="Australia"),
    LeaderboardEntry(rank=8, name="ForestFriend", score=8875, country="Norway"),
    LeaderboardEntry(rank=9, name="ZeroWasteHero", score=8760, country="USA"),
    LeaderboardEntry(rank=10, name="EarthAlly", score=8640, country="UK"),
]


def _find_game_by_slug(slug: str) -> Game:
    for g in GAMES:
        if g.slug == slug:
            return g
    raise HTTPException(status_code=404, detail="Game not found")


@app.get("/api/games", response_model=List[Game])
def get_games() -> List[Game]:
    return GAMES


@app.get("/api/games/{slug}", response_model=Game)
def get_game(slug: str) -> Game:
    return _find_game_by_slug(slug)


@app.get("/api/modes/{mode}", response_model=ModeResponse)
def get_mode(mode: str) -> ModeResponse:
    if mode not in MODE_INFO:
        raise HTTPException(status_code=404, detail="Mode not found")

    games_for_mode = [
        g for g in GAMES if mode in MODES_BY_GAME.get(g.slug, [])
    ]

    return ModeResponse(mode=MODE_INFO[mode], games=games_for_mode)


@app.get("/api/leaderboard", response_model=List[LeaderboardEntry])
def get_leaderboard() -> List[LeaderboardEntry]:
    return LEADERBOARD


@app.post("/api/leaderboard", response_model=List[LeaderboardEntry])
def submit_score(payload: LeaderboardSubmit) -> List[LeaderboardEntry]:
    global LEADERBOARD
    LEADERBOARD.append(
        LeaderboardEntry(rank=0, name=payload.name, score=payload.score, country=payload.country)
    )
    LEADERBOARD.sort(key=lambda e: e.score, reverse=True)
    for idx, entry in enumerate(LEADERBOARD, start=1):
        entry.rank = idx
    LEADERBOARD = LEADERBOARD[:50]
    return LEADERBOARD


@app.post("/api/games/{slug}/start")
def start_game(slug: str):
    game = _find_game_by_slug(slug)
    session_id = f"{game.slug}-session"
    return {
        "message": f"Game '{game.title}' session started",
        "sessionId": session_id,
    }


