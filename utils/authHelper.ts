import { BrowserContext } from '@playwright/test';
import * as fs from 'fs';

export async function injectSessionStorage(context: BrowserContext) 
{
  const sessionPath = 'playwright/.auth/session.json';
  if (fs.existsSync(sessionPath)) 
   {
     const sessionData = JSON.parse(fs.readFileSync(sessionPath, 'utf-8'));
     await context.addInitScript((storage) => 
        {
          if (window.location.hostname === 'gsd.innovasolutions.com') 
            {
               for (const [key, value] of Object.entries(storage)) 
                {
                   window.sessionStorage.setItem(key, value as string);
                }
            }
        },    sessionData);
    } 
}

