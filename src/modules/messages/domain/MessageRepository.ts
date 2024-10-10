import { Message } from './Message';

export interface MessageRepository {
  getAll(): Promise<Message[]>;
  getById(id: number): Promise<Message | null>;
  getByUserId(userId: number): Promise<Message[]>;
  create(message: Omit<Message, 'id'>): Promise<Message | null>;
  update(message: Partial<Message> & { id: number }): Promise<Message | null>;
  remove(id: number): Promise<Message>;
}
