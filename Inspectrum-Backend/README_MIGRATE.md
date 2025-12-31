1. Pinecone: create index

   - single index name: set env PINECONE_INDEX_NAME
   - metric: "cosine"
   - dimension: set to the OpenAI embedding dimension (match model)
     (if using text-embedding-3-small, set index dim to the model's vector length)

2. Env variables:

   - OPENAI_API_KEY
   - PINECONE_API_KEY
   - PINECONE_INDEX_NAME
   - SUPABASE_URL, SUPABASE_KEY

3. Run migration (test on 1 tenant first)
   node scripts/migrate_to_centroids.js

4. Start job worker (in production run as service)
   node workers/jobWorker.js

5. Create dimensions as usual via API (createDimension)
   -> Job will be queued and worker will process and upsert examples+centroids.

6. Query endpoints:
   -> /api/custom/:url_path/query (queryCustomApiController) uses classifySmart.

7. UI testing page:
   - provide controls: shift slider [-0.05, +0.05], centroid_top_k, examples_top_k, margin
   - show centroid hits with scores vs centroid_threshold
   - show example hits with scores vs example_threshold
