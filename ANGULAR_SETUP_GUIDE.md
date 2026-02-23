# Angular Clinical Trial Manager - Setup Guide

A complete Angular-based Clinical Trial Management System converted from React + Vite to Angular + Material Design.

## Project Overview

**Tech Stack:**
- **Framework:** Angular 18+
- **UI Library:** Angular Material 18+
- **Styling:** TailwindCSS 3.4
- **HTTP Client:** Angular HttpClient
- **Forms:** Reactive Forms
- **Routing:** Angular Router
- **Testing:** Jest
- **Build:** Angular CLI
- **Backend:** Express.js (unchanged)

## Installation Steps

### 1. Prerequisites

Ensure you have:
- Node.js 18+ installed
- pnpm package manager (version 10.14.0+)
- Angular CLI installed globally (optional but recommended)

```bash
npm install -g @angular/cli
# or with pnpm
pnpm add -g @angular/cli
```

### 2. Create New Angular Project

```bash
# Create new Angular project (if starting fresh)
ng new clinical-trial-angular --routing --style=css --package-manager=pnpm

cd clinical-trial-angular
```

### 3. Add Dependencies

```bash
# Install Angular Material
pnpm exec ng add @angular/material

# Install TailwindCSS
pnpm add -D tailwindcss postcss autoprefixer

# Initialize Tailwind
pnpm exec tailwindcss init -p

# Install additional Material modules
pnpm add @angular/cdk
```

### 4. Configure TailwindCSS

Update `tailwind.config.js`:

```javascript
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3f51b5',
        secondary: '#ff4081',
      }
    },
  },
  plugins: [],
}
```

Update `src/styles.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom theme colors */
:root {
  --primary-color: #3f51b5;
  --secondary-color: #ff4081;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
}

body {
  font-family: 'Roboto', sans-serif;
  background-color: #f5f5f5;
}
```

### 5. Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.component.ts
│   │   │   └── modal.component.ts
│   │   └── common/
│   ├── pages/
│   │   ├── dashboard/
│   │   │   └── dashboard.component.ts
│   │   ├── trials/
│   │   │   ├── trials-list.component.ts
│   │   │   └── trial-form.component.ts
│   │   ├── participants/
│   │   │   └── participants-list.component.ts
│   │   └── reports/
│   │       └── reports.component.ts
│   ├── services/
│   │   ├── api.service.ts
│   │   ├── auth.service.ts
│   │   └── trial.service.ts
│   ├── shared/
│   │   ├── api.ts
│   │   └── models/
│   ├── app.component.ts
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   └── main.ts
├── styles.css
└── index.html
```

### 6. Environment Configuration

Create `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
};

export const environment_prod = {
  production: true,
  apiUrl: 'https://api.example.com/api',
};
```

### 7. Express Backend Integration

Create `server/proxy.config.json` (for dev server):

```json
{
  "/api": {
    "target": "http://localhost:3001",
    "secure": false,
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

### 8. Update package.json Scripts

```json
{
  "scripts": {
    "dev": "ng serve --proxy-config=server/proxy.config.json --open",
    "build": "ng build",
    "build:prod": "ng build --configuration production",
    "start": "npm run build && node dist/server/index.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "typecheck": "tsc --noEmit",
    "lint": "ng lint"
  }
}
```

### 9. Key Services to Create

#### API Service (`src/app/services/api.service.ts`)

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getTrials(): Observable<any> {
    return this.http.get(`${this.apiUrl}/trials`);
  }

  getTrial(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/trials/${id}`);
  }

  createTrial(trial: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/trials`, trial);
  }

  updateTrial(id: string, trial: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/trials/${id}`, trial);
  }

  deleteTrial(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/trials/${id}`);
  }
}
```

#### Trial Service (`src/app/services/trial.service.ts`)

```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from './api.service';
import { map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TrialService {
  private trialsSubject = new BehaviorSubject<any[]>([]);
  public trials$ = this.trialsSubject.asObservable();

  constructor(private apiService: ApiService) {}

  loadTrials(): Observable<any[]> {
    return this.apiService.getTrials().pipe(
      tap(trials => this.trialsSubject.next(trials))
    );
  }

  getTrial(id: string): Observable<any> {
    return this.apiService.getTrial(id);
  }

  createTrial(trial: any): Observable<any> {
    return this.apiService.createTrial(trial).pipe(
      tap(newTrial => {
        const trials = this.trialsSubject.value;
        this.trialsSubject.next([...trials, newTrial]);
      })
    );
  }

  updateTrial(id: string, trial: any): Observable<any> {
    return this.apiService.updateTrial(id, trial).pipe(
      tap(updatedTrial => {
        const trials = this.trialsSubject.value.map(t => t.id === id ? updatedTrial : t);
        this.trialsSubject.next(trials);
      })
    );
  }

  deleteTrial(id: string): Observable<any> {
    return this.apiService.deleteTrial(id).pipe(
      tap(() => {
        const trials = this.trialsSubject.value.filter(t => t.id !== id);
        this.trialsSubject.next(trials);
      })
    );
  }
}
```

### 10. Running the Application

```bash
# Development mode
pnpm run dev

# Build for production
pnpm run build

# Run production build
pnpm run start

# Run tests
pnpm run test

# Type checking
pnpm run typecheck
```

### 11. Configuring Angular Material Theme

Update `angular.json` to include Material theme:

```json
{
  "projects": {
    "clinical-trial-angular": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "src/styles.css",
              "node_modules/@angular/material/prebuilt-themes/indigo-pink.css"
            ]
          }
        }
      }
    }
  }
}
```

Or create custom theme in `src/custom-theme.scss`:

```scss
@use '@angular/material' as mat;

$my-primary: mat.define-palette(mat.$indigo-palette);
$my-accent: mat.define-palette(mat.$pink-palette, A200, A100, A400);
$my-warn: mat.define-palette(mat.$red-palette);

$my-theme: mat.define-light-theme((
  color: (
    primary: $my-primary,
    accent: $my-accent,
    warn: $my-warn,
  )
));

@include mat.all-component-themes($my-theme);
```

### 12. Setting Up Jest for Testing

```bash
# Install Jest
pnpm add -D jest @types/jest jest-preset-angular

# Create jest.config.js
cat > jest.config.js << 'EOF'
module.exports = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/'
  ],
  globals: {
    'ts-jest': {
      tsconfig: '<rootDir>/tsconfig.spec.json',
      stringifyContentPathRegex: '\\.(html|svg)$',
    },
  },
  coverageDirectory: 'coverage',
  transform: {
    '^.+\\.(ts|mjs|js|html)$': 'jest-preset-angular',
  },
  transformIgnorePatterns: ['node_modules/(?!.*\\.mjs$)'],
  moduleNameMapper: {
    '@app/(.*)': '<rootDir>/src/app/$1',
  },
};
EOF
```

Create `setup-jest.ts`:

```typescript
import 'jest-preset-angular/setup-jest';
```

### 13. Common Issues & Solutions

#### Issue: Material icons not showing
**Solution:** Add to `index.html`:
```html
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
```

#### Issue: TailwindCSS not working
**Solution:** Ensure `input.css` is imported and `angular.json` includes the CSS file.

#### Issue: API calls failing
**Solution:** Ensure Express backend is running and proxy config is correct.

### 14. Deployment

#### Build for Production
```bash
pnpm run build:prod
```

#### Deploy to Netlify
```bash
# Install Netlify CLI
pnpm add -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist/clinical-trial-angular
```

#### Deploy to Vercel
```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel --prod
```

### 15. Performance Optimization

Enable lazy loading for routes:

```typescript
{
  path: 'reports',
  loadComponent: () => import('./pages/reports/reports.component')
    .then(m => m.ReportsComponent)
}
```

Enable production mode:

```bash
ng build --configuration production
```

## File Mappings: React → Angular

| React | Angular |
|-------|---------|
| `client/pages/` | `src/app/pages/` |
| `client/components/` | `src/app/components/` |
| `client/context/` | `src/app/services/` |
| `shared/api.ts` | `src/app/shared/api.ts` |
| `package.json` scripts | `angular.json` / `package.json` |
| React Router | Angular Router |
| React Hook Form | Reactive Forms |
| Context API | Services + RxJS |
| Radix UI | Angular Material |

## Next Steps

1. ✅ Generate Angular project
2. ✅ Install dependencies
3. ✅ Configure TailwindCSS
4. ✅ Set up Material Design
5. Create reusable components
6. Implement services and state management
7. Add authentication/authorization
8. Set up testing
9. Configure CI/CD
10. Deploy to production

## Support & Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular Material](https://material.angular.io)
- [TailwindCSS](https://tailwindcss.com)
- [RxJS Documentation](https://rxjs.dev)
