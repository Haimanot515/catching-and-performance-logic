import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Project } from './entities/project.entity';
import { GetProjectsDto } from './dto/get-projects.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private repo: Repository<Project>,
  ) {}

  // ========================
  // GET ALL (with cache support)
  // ========================
  async findAll(query: GetProjectsDto) {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'DESC',
      name,
    } = query;

    const safeLimit = Math.min(limit, 50);

    const allowedSortFields = ['name', 'createdAt'];
    const safeSortBy = allowedSortFields.includes(sortBy)
      ? sortBy
      : 'createdAt';

    const qb = this.repo.createQueryBuilder('project');

    // Filtering
    if (name) {
      qb.andWhere('project.name ILIKE :name', {
        name: `%${name}%`,
      });
    }

    // Sorting + Pagination
    qb.orderBy(`project.${safeSortBy}`, order)
      .skip((page - 1) * safeLimit)
      .take(safeLimit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit: safeLimit,
    };
  }

  // ========================
  // CREATE
  // ========================
  async create(dto: Partial<Project>) {
    const project = this.repo.create(dto);
    return this.repo.save(project);
  }

  // ========================
  // GET ONE
  // ========================
  async findOne(id: number) {
    const project = await this.repo.findOne({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  // ========================
  // UPDATE
  // ========================
  async update(id: number, dto: Partial<Project>) {
    const project = await this.findOne(id);

    Object.assign(project, dto);

    return this.repo.save(project);
  }

  // ========================
  // DELETE
  // ========================
  async remove(id: number) {
    const project = await this.findOne(id);

    return this.repo.remove(project);
  }
}