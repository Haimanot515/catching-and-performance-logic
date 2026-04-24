import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Query,
  UseInterceptors,
} from '@nestjs/common';

import {
  CacheInterceptor,
  CacheTTL,
} from '@nestjs/cache-manager';

import { ProjectsService } from './projects.service';
import { GetProjectsDto } from './dto/get-projects.dto';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  // ========================
  // GET ALL (CACHED )
  // ========================
  @UseInterceptors(CacheInterceptor)
  @CacheTTL(60)
  @Get()
  findAll(@Query() query: GetProjectsDto) {
    return this.projectsService.findAll(query);
  }

  // ========================
  // CREATE
  // ========================
  @Post()
  create(@Body() dto: any) {
    return this.projectsService.create(dto);
  }

  // ========================
  // GET ONE
  // ========================
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(+id);
  }

  // ========================
  // UPDATE
  // ========================
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.projectsService.update(+id, dto);
  }

  // ========================
  // DELETE
  // ========================
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projectsService.remove(+id);
  }
}