export class CreatePostDto {
  heading: string;
  subheading?: string;
  imageSource?: string;
  link?: string;
  description: string;
  captions?: string[];
  tags?: string[];
}
