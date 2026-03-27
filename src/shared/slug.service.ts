import { Injectable } from '@nestjs/common';

@Injectable()
export class SlugService {
  
  generateSlug(text: string): string {
    if (!text) return '';

    return text
      .toString()
      .toLowerCase()
      // Chuẩn hóa chuỗi Unicode, tách các dấu tiếng Việt ra khỏi chữ cái gốc
      .normalize('NFD') 
      // Xóa toàn bộ các dấu tiếng Việt vừa được tách ra
      .replace(/[\u0300-\u036f]/g, '') 
      // Đổi chữ 'đ' và 'Đ' của tiếng Việt thành chữ 'd'
      .replace(/[đĐ]/g, 'd') 
      // Xóa bỏ tất cả các ký tự không phải là chữ cái, chữ số, khoảng trắng hoặc dấu gạch ngang
      .replace(/[^a-z0-9\s-]/g, '') 
      // Thay thế khoảng trắng (spaces) bằng dấu gạch ngang (-)
      .replace(/\s+/g, '-') 
      // Xóa các dấu gạch ngang liên tiếp (ví dụ: biến '---' thành '-')
      .replace(/-+/g, '-') 
      // Xóa dấu gạch ngang ở đầu và cuối chuỗi (nếu có)
      .trim()
      .replace(/^-+|-+$/g, ''); 
  }
}