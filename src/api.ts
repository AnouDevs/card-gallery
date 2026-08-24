type Photo = {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
};

type DisplayedPhoto = Omit<Photo, "albumId">;

async function fetchPhotos(): Promise<Photo[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=6");
  const data = await response.json();
  return data;
}

export { fetchPhotos };
export type { Photo, DisplayedPhoto };