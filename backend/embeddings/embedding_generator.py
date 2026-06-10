from sentence_transformers import SentenceTransformer


class EmbeddingGenerator:

    model = None

    @classmethod
    def get_model(cls):

        print("LOADING EMBEDDING MODEL")

        if cls.model is None:
            cls.model = SentenceTransformer(
                "all-MiniLM-L6-v2"
            )

        print("EMBEDDING MODEL LOADED")

        return cls.model

    @staticmethod
    def generate_embedding(text: str):

        model = EmbeddingGenerator.get_model()

        embedding = model.encode(text)

        return embedding.tolist()

    @staticmethod
    def generate_query_embedding(query: str):

        model = EmbeddingGenerator.get_model()

        embedding = model.encode(query)

        return embedding.tolist()