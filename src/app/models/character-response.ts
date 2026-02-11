import{Character} from './character';

export interface CharacterResponse {
  count: number;
    next: string | null;    
    previous: string | null;
    pages: number;
    results: Character[];
}