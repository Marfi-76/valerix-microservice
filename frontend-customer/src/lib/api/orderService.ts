import apiClient from './client';

export interface CreateOrderDTO {
    customerId: string;
    items: Array<{
        productId: string;
        quantity: number;
        price: number;
    }>;
}

export interface Order {
    orderId: string;
    customerId: string;
    status: string;
    total: number;
    createdAt: string;
    items: Array<{
        productId: string;
        quantity: number;
        price: number;
    }>;
}

export const orderService = {
    /**
     * Create a new order
     */
    createOrder: async (data: CreateOrderDTO): Promise<Order> => {
        // Generate unique idempotency key
        const idempotencyKey = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        const response = await apiClient.post('/api/orders', {
            ...data,
            idempotencyKey,
        });
        return response.data;
    },

    /**
     * Get order by ID
     */
    getOrder: async (orderId: string): Promise<Order> => {
        const response = await apiClient.get(`/api/orders/${orderId}`);
        return response.data;
    },

    /**
     * List orders
     */
    listOrders: async (customerId?: string, limit = 10, offset = 0): Promise<{ orders: Order[]; count: number }> => {
        const response = await apiClient.get('/api/orders', {
            params: { customerId, limit, offset },
        });
        return response.data;
    },

    /**
     * Check health
     */
    checkHealth: async () => {
        const response = await apiClient.get('/health');
        return response.data;
    },
};
