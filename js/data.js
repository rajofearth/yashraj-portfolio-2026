window.portfolioData = {
  identity: {
    name: 'yashraj',
    fullName: 'yashraj maher',
    role: 'cs/it student, ai/ml practitioner, full-stack and systems developer',
    shortRole: 'cs/it student, ai/ml practitioner',
    description: "you know me, or you're about to. i finish what i start, mostly because leaving something half built bothers me more than staying up late to close it out. everything below is what that habit turned into.",
    email: 'maheryashraj@gmail.com',
    socials: [
      { label: 'github', href: 'https://github.com/rajofearth' },
      { label: 'huggingface', href: 'https://huggingface.co/rajofearth' },
      { label: 'x', href: 'https://x.com/yashrajmaher' },
      { label: 'linkedin', href: 'https://linkedin.com/in/yashrajmaher' },
      { label: 'instagram', href: 'https://instagram.com/yashraj.maher' }
    ]
  },
  projects: [
    { name: "eve's eye", date: '06/26-06/26', tag: 'ai security, cerebras', tags: 'ml cv systems', description: 'real time security monitoring with gemma 4 31b on cerebras cloud for threat detection, built at the cerebras x deepmind hackathon.', caption: "eve's eye spec", rows: [['stack', 'next.js 16, cerebras sdk, sqlite'], ['source', 'github.com/rajofearth/eves-eye', 'https://github.com/rajofearth/eves-eye']] },
    { name: 'camx2', date: '12/25-06/26', tag: 'local-first surveillance', tags: 'cv systems ml', description: 'multi camera surveillance without cloud dependency. onnx webgpu inference, vlm threat verification, video q&a pipeline.', caption: 'camx2 spec', rows: [['stack', 'next.js, onnx runtime, webgpu'], ['source', 'github.com/rajofearth/camx2', 'https://github.com/rajofearth/camx2']] },
    { name: 'muxics', date: '02/26-06/26', tag: 'desktop music player', tags: 'native web', description: 'winamp inspired cross platform music player and unofficial youtube client. local playback plus streaming, works everywhere.', caption: 'muxics spec', rows: [['stack', 'electron, react, vite'], ['source', 'github.com/rajofearth/muxics', 'https://github.com/rajofearth/muxics']] },
    { name: 'bukmarks', date: '01/26-03/26', tag: 'bookmark platform', tags: 'web', description: 'imports chromium bookmarks into a clean searchable interface with chrome and firefox extensions.', caption: 'bukmarks spec', rows: [['stack', 'next.js, convex, better auth, gsap'], ['source', 'github.com/rajofearth/bukmarks', 'https://github.com/rajofearth/bukmarks']] },
    { name: 'yotes', date: '12/24-02/26', tag: 'privacy-first notes', tags: 'web ml', description: 'client side aes-gcm encryption, real time sync, pwa. ai powered search summaries via gemini, no subscriptions, no data mining.', caption: 'yotes spec', rows: [['stack', 'react, convex, gemini'], ['source', 'github.com/rajofearth/yotes', 'https://github.com/rajofearth/yotes']] },
    { name: 'patchcore_service', date: '12/25-01/26', tag: 'anomaly detection', tags: 'cv ml web', description: 'package damage detection using patchcore and wideresnet-50-2. web ui and rest api with cors.', caption: 'patchcore_service spec', rows: [['stack', 'python, flask, pytorch'], ['source', 'github.com/rajofearth/patchcore_service', 'https://github.com/rajofearth/patchcore_service']] },
    { name: 'avdbuddy-win', date: '02/26-03/26', tag: 'android virtual device manager', tags: 'native systems', description: 'manage android virtual devices without opening android studio. guided creation wizard for all form factors.', caption: 'avdbuddy-win spec', rows: [['stack', 'bun, webview, typescript'], ['source', 'github.com/rajofearth/avdbuddy-win', 'https://github.com/rajofearth/avdbuddy-win']] },
    { name: 'your universe', date: 'current', tag: 'social platform', tags: 'web', description: 'x like platform with chat, feed ranking, research paper search, and scholar discovery. live demo, read only.', caption: 'your universe spec', rows: [['stack', 'next.js'], ['demo', 'your-universe.vercel.app', 'https://your-universe.vercel.app/']] }
  ],
  stack: [
    ['web & product', 'Next.js, React, React Native, TypeScript, Vite'],
    ['desktop & systems', 'Electron, Bun, Win32 API'],
    ['computer vision', 'ONNX Runtime, WebGPU, YOLO'],
    ['ai & ml', 'llama-cpp, Unsloth, Transformers.js'],
    ['backend & tooling', 'Python, Flask, SQLite, Docker, Git']
  ],
  models: [
    { name: 'chinchilla-1-73m', href: 'https://huggingface.co/rajofearth/Chinchilla-1-73M', description: '73.5m parameter instruction tuned lm, custom nanochat architecture. trained from scratch on modal.' },
    { name: 'lfm2.5-vl-1.6b ucf crime', href: 'https://huggingface.co/rajofearth/lfm-ucf-unsloth', description: 'surveillance crime detection on ucf dataset. lora adapters, +9.6% over base.' },
    { name: 'lfm2.5-vl-400m ucf crime', href: 'https://huggingface.co/rajofearth/lfm-2.5-VL-ucf-400M-unsloth', description: '400m variant, lora adapters. trained on free colab t4.' },
  ],
  writing: [
    ['Mar 2026', '2026-03', 'I Fine-Tuned a Vision Model for Crime Detection on a Free GPU', 'https://yashrajmaher.com/my-words/lfm-ucf'],
    ['Oct 2024', '2024-10', 'How I Automated My Jellyfin Music Library Cleanup with Python', 'https://yashrajmaher.com/my-words/automating-jellyfin-music-library-with-python'],
    ['Feb 2024', '2024-02', "Yotes: My Quest to Build a Notes App That's Actually Mine", 'https://yashrajmaher.com/my-words/yotes']
  ]
};
