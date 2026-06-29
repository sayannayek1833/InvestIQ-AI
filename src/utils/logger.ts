/**
 * Environment-aware Logger Utility
 */
type LogLevel = 'debug' | 'info' | 'warn' | 'error';

class Logger {
  private isDevelopment = process.env.NODE_ENV !== 'production';

  private formatMessage(level: LogLevel, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
  }

  debug(message: string, ...meta: unknown[]): void {
    if (this.isDevelopment) {
      console.debug(this.formatMessage('debug', message), ...meta);
    }
  }

  info(message: string, ...meta: unknown[]): void {
    console.info(this.formatMessage('info', message), ...meta);
  }

  warn(message: string, ...meta: unknown[]): void {
    console.warn(this.formatMessage('warn', message), ...meta);
  }

  error(message: string, ...meta: unknown[]): void {
    console.error(this.formatMessage('error', message), ...meta);
  }
}

export const logger = new Logger();
