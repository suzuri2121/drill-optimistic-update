export type Article = { id: string; title: string; favorited: boolean };

let store: Article[] = Array.from({ length: 20 }, (_, i) => ({
  id: String(i + 1),
  title: `記事タイトル ${i + 1}`,
  favorited: false,
}));

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const randomDelay = () => 800 + Math.random() * 2500;

export async function fetchArticles(): Promise<Article[]> {
  await sleep(600);
  return store.map((a) => ({ ...a }));
}

export const script: { delay: number; fail: boolean }[] = [];

export async function patchFavorite(
  id: string,
  favorited: boolean,
): Promise<{ id: string; favorited: boolean }> {
  const s = script.shift();
  const delay = s ? s.delay : randomDelay();
  const willFail = s ? s.fail : Math.random() < 0.33;
  await sleep(delay);
  if (willFail) {
    console.warn(`[mock] FAIL   id=${id} -> ${favorited} (${delay | 0}ms)`);
    throw new Error(`500 /articles/${id}/favorite`);
  }
  store = store.map((a) => (a.id === id ? { ...a, favorited } : a));
  console.log(`[mock] OK     id=${id} -> ${favorited} (${delay | 0}ms)`);
  return { id, favorited };
}

// 検証用：サーバー側の真の状態を覗く（本来のAPIには存在しない想定）
export function peekStore(): Article[] {
  return store.map((a) => ({ ...a }));
}