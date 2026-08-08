import { Body, Controller, Get, Param, Post, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request, Response } from 'express';
import { log } from 'console';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }

  //   @Get('greet/:id')
  //   public introduce(@Req() request: Request, @Res() response: Response) {
  //     console.log('params: ', request.params);
  //     console.log('query: ', request.query);
  //     const result = this.dogService.introduce();
  //     response.status(200).send(result);
  //   }

  // ---- togridan togri NESTJS decorateorlar orqali params va querylarni qulay tarzda umumiy olish usuli
  @Get('greet/:id')
  public introduce(@Param() params: any, @Query() query: any): string {
    console.log('params: ', params);
    console.log('query: ', query);
    return this.dogService.introduce();
  }

  //   //. ----- faqat paramsni id sini ozini olish uchun + queryni ozini olish uchun
  //   @Get('greet/:id')
  //   public introduce(@Param("id") id: string, @Query("name") name: string): string {
  //     console.log('id: ', id);
  //     console.log('name: ', name);
  //     return this.dogService.introduce();
  //   }

  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body: ', body);

    return this.dogService.modifyDetail();
  }
}
