import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@shared/models': resolve(__dirname, 'projects/shared/src/lib/models/index.ts'),
      '@shared/services': resolve(__dirname, 'projects/shared/src/lib/services/index.ts'),
      '@shared/guards': resolve(__dirname, 'projects/shared/src/lib/guards/index.ts'),
      '@employee-management/routes': resolve(__dirname, 'projects/employee-management/src/app/app.routes.ts'),
      '@leave-management/routes': resolve(__dirname, 'projects/leave-management/src/app/app.routes.ts'),
      '@payroll/routes': resolve(__dirname, 'projects/payroll/src/app/app.routes.ts'),
      '@reports/routes': resolve(__dirname, 'projects/reports/src/app/app.routes.ts'),
    },
  },
});
