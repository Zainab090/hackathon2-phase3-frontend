// src/services/openRouterService.ts

interface ChatResponse {
  response: string;
  conversation_id: string;
  todo_id?: string;
}

class OpenRouterService {
  async sendMessage(message: string, conversationId?: string): Promise<ChatResponse> {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

      const response = await fetch(`${apiUrl}/v1/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify({
          message,
          conversation_id: conversationId
        })
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.statusText}`);
      }

      const data = await response.json();

      return {
        response: data.response,
        conversation_id: data.conversation_id,
        todo_id: data.todo_id
      };

    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }
}

export const openRouterService = new OpenRouterService();
