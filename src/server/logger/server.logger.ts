type ServerLogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

class ServerLogger {
  private colors = {
    INFO: '\x1b[36m', // Cyan
    WARN: '\x1b[33m', // Yellow
    ERROR: '\x1b[31m', // Red
    DEBUG: '\x1b[90m', // Gray
    reset: '\x1b[0m',
  };

  private format(level: ServerLogLevel, message: string, requestId?: string): string {
    const timestamp = new Date().toISOString();
    const reqTag = requestId ? ` [ReqID: ${requestId}]` : '';
    const color = this.colors[level] || '';
    return `${color}[${timestamp}] [${level}]${reqTag}: ${message}${this.colors.reset}`;
  }

  info(message: string, requestId?: string): void {
    console.log(this.format('INFO', message, requestId));
  }

  warn(message: string, requestId?: string): void {
    console.warn(this.format('WARN', message, requestId));
  }

  error(message: string, error?: unknown, requestId?: string): void {
    const errMessage = error instanceof Error ? `${message} -> ${error.message}` : message;
    console.error(this.format('ERROR', errMessage, requestId));
    if (error instanceof Error && error.stack) {
      console.error(this.colors.DEBUG + error.stack + this.colors.reset);
    }
  }

  debug(message: string, requestId?: string): void {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(this.format('DEBUG', message, requestId));
    }
  }
}

export const serverLogger = new ServerLogger();
