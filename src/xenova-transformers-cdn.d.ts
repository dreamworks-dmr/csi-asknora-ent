/** CDN bundle loaded at runtime via dynamic import (see EmbeddingService). */
declare module 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.1' {
  export function pipeline(
    task: string,
    model: string,
    options?: Record<string, unknown>
  ): Promise<(text: string, opts?: Record<string, unknown>) => Promise<{ data: Float32Array }>>;

  export const env: {
    allowLocalModels: boolean;
    useBrowserCache: boolean;
  };
}
