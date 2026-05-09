import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { HttpException } from '@nestjs/common';

@Injectable()
export class ProxyService {
  
async forwardRequest(method: string,url:string,data?: any,headers?:any){
  try{  
    const response=await axios({
      method,
      url,
      data,
      headers
    })
    return response.data;
  }catch(error:any){
    throw new HttpException(
      error.response?.data || 'Proxy request failed', 
      error.response?.status || 500);
  }
}
}
