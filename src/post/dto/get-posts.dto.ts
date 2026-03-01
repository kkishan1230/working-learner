export class GetPostsDto {
  limit?: number;
  offset?: number;
  search?: string;
  tags?: string[]; // Simplistic verification for now, might need transformation pipe later if passed as comma-separated string
}
