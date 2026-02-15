export class Logger {
    static info(message: string, data?: any): void {
        console.log(`[INFO] ${new Date().toISOString()} - ${message}`, data || '');
    }

    static error(message: string, error?: any): void {
        console.error(
            `[ERROR] ${new Date().toISOString()} - ${message}`,
            error || ''
        );
    }

    static warn(message: string, data?: any): void {
        console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, data || '');
    }

    static trade(message: string, data?: any): void {
        console.log(
            `[TRADE] ${new Date().toISOString()} - ${message}`,
            data || ''
        );
    }

    static bot(message: string, data?: any): void {
        console.log(`[BOT] ${new Date().toISOString()} - ${message}`, data || '');
    }
}
