from pymongo import MongoClient
import pandas as pd

# 🔗 Connect to MongoDB
MONGO_URI="mongodb+srv://vamshivardhan987_db_user:yHa8P9nAfn5dMyss@cluster0.l4bjzcp.mongodb.net/faceAuthDB?retryWrites=true&w=majority&appName=Cluster0"
client = MongoClient(MONGO_URI)
db = client["faceAuthDB"]
# 👉 Choose collection (example: face_vectors)
collection = db["face_vectors"]

# 🔍 Fetch data
data = list(collection.find({}, {"_id": 0}))  # exclude _id

# 📊 Convert to DataFrame
df = pd.DataFrame(data)

# 🧹 Optional: shorten embedding vector for readability
if "embedding_vector" in df.columns:
    df["embedding_vector"] = df["embedding_vector"].apply(lambda x: str(x[:5]) + "...")

# 💾 Save to CSV
df.to_csv("face_dataset.csv", index=False)

print("✅ Dataset exported successfully!")