Tentu, ini adalah **Blueprints Lengkap (Step-by-Step Guide)** untuk membangun **PeanutStarter** dari nol hingga siap simulasi.

Panduan ini dibagi menjadi 5 Fase:

1. **Inisialisasi Project** (Menyiapkan pondasi).
2. **Coding CLI** (Membuat otak & tampilan).
3. **Data Registry** (Menyiapkan sumber rules).
4. **Installer Script** (Membuat script instalasi ajaib).
5. **Simulasi & Testing** (Mencoba hasil akhir).

---

### FASE 1: Inisialisasi Project (Pondasi)

Kita akan membuat folder project dan menginstall library yang dibutuhkan.

**1. Buka Terminal & Buat Folder:**

```bash
mkdir peanutstarter
cd peanutstarter
npm init -y

```

**2. Install Dependencies:**
Kita butuh TypeScript dan library UI `@clack/prompts`.

```bash
# Dependencies Utama
npm install @clack/prompts picocolors commander fs-extra open

# Dependencies Dev (TypeScript)
npm install typescript ts-node @types/node --save-dev

```

**3. Setup TypeScript:**
Jalankan perintah ini untuk membuat `tsconfig.json`:

```bash
npx tsc --init

```

**4. Konfigurasi `package.json`:**
Buka file `package.json` di text editor, lalu ubah isinya menjadi seperti ini agar perintah `peanut` bisa dikenal sistem.

```json
{
  "name": "peanutstarter",
  "version": "1.0.0",
  "description": "The AI-First Project Scaffolder",
  "type": "module",
  "bin": {
    "peanut": "./dist/index.js"
  },
  "scripts": {
    "build": "tsc",
    "dev": "ts-node src/index.ts",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "@clack/prompts": "^0.7.0",
    "picocolors": "^1.0.0",
    "fs-extra": "^11.2.0",
    "commander": "^11.1.0"
  }
}
```

---

### FASE 2: Coding CLI (Otak Peanut)

Buat folder `src`, lalu buat file `src/index.ts`. Ini adalah kode utama yang mengatur alur pertanyaan "AI Tool" dan "Framework".

**File: `src/index.ts**`

```typescript
#!/usr/bin/env node
import {
  intro,
  outro,
  text,
  select,
  group,
  spinner,
  cancel,
  isCancel,
} from "@clack/prompts";
import color from "picocolors";
import { setTimeout } from "node:timers/promises";

// 1. Fungsi Banner ASCII Art
function showBanner() {
  console.clear();
  console.log(
    color.yellow(`
   ___  ___  __ _ _ __  _   _| |_ 
  / _ \\/ _ \\/ _\` | '_ \\| | | | __|
 |  __/  __/ (_| | | | | |_| | |_ 
  \\___|\\___|\\__,_|_| |_|\\__,_|\\__|  v1.0
  `),
  );
  console.log(color.dim(" 🥜 The AI-First Starter Pack\n"));
}

async function main() {
  showBanner();

  intro(`${color.bgYellow(color.black(" NEW SESSION "))}`);

  // 2. Pertanyaan Beruntun (Group)
  const projectConfig = await group(
    {
      name: () =>
        text({
          message: "What is your project name?",
          placeholder: "my-ai-app",
          validate: (value) => {
            if (!value) return "Name is required!";
            if (value.includes(" ")) return "No spaces allowed!";
          },
        }),

      aiTool: () =>
        select({
          message: "Which AI Coder are you using?",
          options: [
            {
              value: "cursor",
              label: "Cursor",
              hint: "Generates .cursorrules",
            },
            {
              value: "windsurf",
              label: "Windsurf",
              hint: "Generates .windsurfrules",
            },
            {
              value: "claude",
              label: "Claude Code",
              hint: "Generates CLAUDE.md",
            },
          ],
        }),

      framework: () =>
        select({
          message: "Pick your stack:",
          options: [
            { value: "nextjs", label: "Next.js 14", hint: "App Router" },
            { value: "laravel", label: "Laravel 11", hint: "PHP" },
            { value: "python", label: "FastAPI", hint: "Python" },
          ],
        }),
    },
    {
      onCancel: () => {
        cancel("Operation cancelled.");
        process.exit(0);
      },
    },
  );

  // 3. Proses Eksekusi (Simulasi)
  const s = spinner();

  // A. Scaffold Project
  s.start(`Planting seeds for ${color.cyan(projectConfig.name)}...`);
  await setTimeout(2000); // Simulasi install framework (npm create...)
  s.message("Framework scaffolded.");

  // B. Inject AI Rules
  s.message(
    `Injecting intelligence for ${color.magenta(projectConfig.aiTool)}...`,
  );
  await setTimeout(1500); // Simulasi download rules dari registry

  // Logic sederhana penentuan file rules
  let ruleFile = "";
  if (projectConfig.aiTool === "cursor") ruleFile = ".cursorrules";
  if (projectConfig.aiTool === "windsurf") ruleFile = ".windsurfrules";
  if (projectConfig.aiTool === "claude") ruleFile = "CLAUDE.md";

  s.stop("All set!");

  // 4. Outro
  outro(`
    ${color.green("Success!")} Your AI-ready project is here. 🥜

    Project:   ${color.cyan(projectConfig.name)}
    AI Rules:  ${color.magenta(ruleFile)} (Injected)
    Stack:     ${color.yellow(projectConfig.framework)}

    Run this to start:
    ${color.dim("$")} cd ${projectConfig.name}
    ${color.dim("$")} code .
  `);
}

main().catch(console.error);
```

---

### FASE 3: Data Registry (Otak Eksternal)

Meskipun di kode `src/index.ts` kita masih simulasi, kita perlu menyiapkan struktur JSON untuk masa depan agar mendukung banyak framework.

Buat file `registry.json` di root folder (sebagai referensi).

**File: `registry.json**`

```json
[
  {
    "id": "nextjs",
    "name": "Next.js 14",
    "scaffold": "npx create-next-app@latest {{name}}",
    "rules": {
      "cursor": "https://raw.githubusercontent.com/username/peanut-rules/main/nextjs/cursor.mdc",
      "claude": "https://raw.githubusercontent.com/username/peanut-rules/main/nextjs/claude.md"
    }
  },
  {
    "id": "laravel",
    "name": "Laravel 11",
    "scaffold": "composer create-project laravel/laravel {{name}}",
    "rules": {
      "cursor": "https://raw.githubusercontent.com/username/peanut-rules/main/laravel/cursor.mdc"
    }
  }
]
```

---

### FASE 4: Installer Script (Magic Command)

Buat file `install.sh` di root folder. Ini script yang nanti akan Anda host di internet (GitHub) agar user bisa menjalankan `curl | bash`.

**File: `install.sh**`

```bash
#!/bin/bash

# Warna output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Header
echo -e "${YELLOW}"
echo "   ___  ___  __ _ _ __  _   _| |_ "
echo "  / _ \/ _ \/ _\` | '_ \| | | | __|"
echo " |  __/  __/ (_| | | | | |_| | |_ "
echo "  \___|\___|\__,_|_| |_|\__,_|\\__|"
echo -e "${NC}"
echo -e "${GREEN}🥜 Installing PeanutStarter...${NC}"

# Cek Node.js
if ! command -v npm &> /dev/null
then
    echo "❌ Error: Node.js is required."
    exit 1
fi

# Install Global (Nanti ganti 'peanutstarter' dengan nama package asli di NPM)
npm install -g peanutstarter

echo -e "\n${GREEN}✅ Ready! Type 'peanut' to start.${NC}"

```

---

### FASE 5: Simulasi & Testing (Final Workflow)

Sekarang saatnya kita coba menjalankannya di komputer Anda seolah-olah Anda adalah user yang sudah menginstallnya.

**Langkah 1: Build TypeScript**
Kita perlu mengubah kode TypeScript (`.ts`) menjadi JavaScript (`.js`).

```bash
npm run build

```

**Langkah 2: Simulasi Install Global (`npm link`)**
Perintah ini akan "membohongi" komputer Anda. Dia membuat komputer berpikir bahwa `peanutstarter` sudah terinstall secara global dari NPM, padahal dia hanya me-link ke folder lokal Anda.

```bash
npm link

```

_Tunggu sampai selesai._

**Langkah 3: Jalankan Command `peanut**`
Sekarang, coba buka terminal baru atau tetap di terminal yang sama, dan ketik perintah ajaib Anda:

```bash
peanut

```

---

### Apa yang Akan Anda Lihat (Hasil Akhir)?

Jika semua lancar, layar terminal Anda akan menampilkan:

1. **Logo Kacang ASCII** berwarna kuning.
2. Pertanyaan: _"What is your project name?"_
3. Pertanyaan: _"Which AI Coder are you using?"_ (Pilih Cursor).
4. Pertanyaan: _"Pick your stack:"_ (Pilih Next.js).
5. Spinner loading: _"Planting seeds..."_
6. Spinner loading: _"Injecting intelligence for Cursor..."_
7. **Sukses Message:**
   > Success! Your AI-ready project is here. 🥜
   > AI Rules: .cursorrules (Injected)

Selamat! Anda baru saja membuat **MVP (Minimum Viable Product)** dari PeanutStarter.

**Langkah Selanjutnya:**
Setelah simulasi ini berhasil, langkah "real"-nya adalah:

1. Buat akun di [NPMJS.com](https://npmjs.com).
2. Jalankan `npm publish`.
3. Upload `install.sh` ke GitHub.
4. Sebarkan perintah `curl` Anda ke dunia!
