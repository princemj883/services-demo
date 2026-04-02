import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggerService 
{
  private getTimeStamp(): string 
  {
    return new Date().toLocaleTimeString();
  }

  log(message: string): void
  {
    console.log(`[${this.getTimeStamp()}] [LOG] ${message}`);
  }

  warn(message: string): void
  {
    console.warn(`[${this.getTimeStamp()}] [WARN] ${message}`);
  }

  error(message: string): void
  {
    console.error(`[${this.getTimeStamp()}] [ERROR] ${message}`);
  }
}
