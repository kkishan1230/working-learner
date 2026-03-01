import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { GetPostsDto } from './dto/get-posts.dto';
import { Post } from './entities/post.entity';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  async create(createPostDto: CreatePostDto): Promise<Post> {
    const post = this.postRepository.create(createPostDto);
    return await this.postRepository.save(post);
  }

  async findAll(getPostsDto: GetPostsDto): Promise<Post[]> {
    const { limit = 10, offset = 0, search, tags } = getPostsDto;

    const queryBuilder = this.postRepository.createQueryBuilder('post');

    if (search) {
      queryBuilder.andWhere(
        '(post.heading LIKE :search OR post.subheading LIKE :search OR post.description LIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (tags && tags.length > 0) {
      // Simple array handling in TypeORM/Postgres can be tricky with LIKE.
      // For 'simple-array', TypeORM stores as "tag1,tag2".
      // This is a basic implementation. For more robust array handling, Postgres array type is better,
      // but 'simple-array' is string-based.
      tags.forEach((tag, index) => {
        queryBuilder.andWhere(`post.tags LIKE :tag${index}`, {
          tag: `%${tag}%`,
        });
      });
    }

    queryBuilder.skip(offset).take(limit).orderBy('post.createdAt', 'DESC');

    return await queryBuilder.getMany();
  }

  async findOne(id: number): Promise<Post> {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto): Promise<Post> {
    const post = await this.findOne(id);
    Object.assign(post, updatePostDto);
    return await this.postRepository.save(post);
  }

  async remove(id: number): Promise<void> {
    const post = await this.findOne(id);
    await this.postRepository.remove(post);
  }
}
