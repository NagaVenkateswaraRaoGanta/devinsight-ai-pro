from sentence_transformers import SentenceTransformer


class EmbeddingGenerator:

    model = SentenceTransformer(
        "all-MiniLM-L6-v2"
    )

    @staticmethod
    def generate_embedding(text: str):

        embedding = EmbeddingGenerator.model.encode(
            text
        )

        return embedding.tolist()
    
    @staticmethod
    def generate_query_embedding(
        query: str
    ):

        embedding = (
            EmbeddingGenerator.model.encode(
                query
            )
        )

        return embedding.tolist()