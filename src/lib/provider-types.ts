// Data shapes consumed from external catalog providers.
// These describe the fields used by the import pipeline, not a runtime validation guarantee.
export type TmdbMovie = {
  id: number;
  title?: string;
  original_title?: string;
  release_date?: string;
  original_language?: string;
  vote_average?: number;
  vote_count?: number;
  poster_path?: string | null;
  overview?: string;
  runtime?: number;
  production_countries?: { iso_3166_1: string }[];
  genres?: { name: string }[];
  keywords?: { keywords?: { name: string }[] };
  translations?: {
    translations?: { iso_639_1: string; data?: { title?: string; overview?: string } }[];
  };
  credits?: { crew?: { job: string; name: string }[] };
  videos?: { results?: { site: string; type: string; official?: boolean; key: string }[] };
};
export type OpenLibraryBook = {
  key: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
  edition_count?: number;
  subject?: string[];
  number_of_pages_median?: number;
};
export type GoogleVolume = {
  id: string;
  volumeInfo?: {
    title?: string;
    authors?: string[];
    publishedDate?: string;
    pageCount?: number;
    imageLinks?: { thumbnail?: string };
    industryIdentifiers?: { identifier?: string }[];
    categories?: string[];
    description?: string;
    ratingsCount?: number;
  };
};
export type WikidataBinding = {
  work: { value: string };
  workLabel?: { value: string };
  workEn?: { value: string };
  date?: { value: string };
  creatorLabel?: { value: string };
  authorLabel?: { value: string };
};
