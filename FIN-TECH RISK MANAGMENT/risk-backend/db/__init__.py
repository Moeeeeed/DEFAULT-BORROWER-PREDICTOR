from pymongo import MongoClient
from config import Config

client = MongoClient(Config.MONGO_URI)
db = client.get_database()


threshold=db.threshold
users = db.users
borrowers = db.borrowers
models = db.models
results = db.results

