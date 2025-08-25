import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { LoggerModule, NgxLoggerLevel } from 'ngx-logger';

export const appConfig: ApplicationConfig = {
    providers: [
		provideZoneChangeDetection({ eventCoalescing: true }),
		provideRouter(routes),
		importProvidersFrom(LoggerModule.forRoot({
	      serverLoggingUrl: 'http://localhost:4200/', // Replace with YOUR API
	      level: NgxLoggerLevel.TRACE,
	      serverLogLevel: NgxLoggerLevel.ERROR,
	      disableConsoleLogging: false
	    }))
	]
};
