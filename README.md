<div align="center">
  <img src="guide_media/agnes/agnes-icon.webp" width="88" height="88" alt="Agnes Tachyon">
  <h1>MRA</h1>
  <p>Miku, Rin and Agnes on your Windows desktop.</p>
  <p>
    <strong><a href="https://github.com/yk730166-create/agnes-tachyon/releases/latest/download/AgnesTachyonSetup.exe">Download for Windows</a></strong>
    &nbsp; · &nbsp; <a href="https://yk730166-create.github.io/agnes-tachyon/">Field guide</a>
    &nbsp; · &nbsp; <a href="RELEASE_NOTES.md">What changed</a>
  </p>
</div>

I wanted Agnes to hang out on my desktop while I played. Now she can watch a game with me, help me figure out an error, or sit on a cardboard box and draw a cat. If you just installed her, start with the cat.

**[7.1.1 · Follow the cursor, share the chat (build 1)](https://github.com/yk730166-create/agnes-tachyon/releases/tag/v7.1.1.1)** · Windows 10 (1809+, including LTSC 2019 and later) or Windows 11 · 64-bit

## First five minutes

1. Run **AgnesTachyonSetup.exe**. If you're on the Releases page, that's the only file you need. The app reads `update-manifest.json` itself.
2. Choose **Agnes, Miku, Rin** or a mix. Open **Intelligence**, pick an AI and run **Check my setup**. You can start with text and set up voice later.
3. **Middle-click any character** outside a game. Type a message and press <kbd>Enter</kbd>. Pick a name to switch speakers in the same conversation. Only the person you pick answers. Middle-click them again to close chat.

**Coming from 6.x?** Quit the old copy first. Version 7 installs alongside it. Use **Import previous settings**, review the draft, then **Save changes**. Use **Import key** for each service and **Notebook** for old notes.

## A few things to try

| Try | How it works |
| :--- | :--- |
| Follow along | Click a character to follow your cursor. Move farther away to make them run. Click again to stop. Drag to move them instead. |
| A sketch | Ask **“Draw a little cat.”** Watch in chat, say “faster” or “finish it now”, then save a PNG in **Studio**. Sketches need a connected AI. |
| A rewrite | Paste the draft and ask **“Can you make this friendlier without making it longer?”** |
| Voice chat | Pick a talk key in **Voice & sound**. Hold it while speaking and release to send. |
| A snack | Open **Characters**, pick a companion and choose **Snack**. |
| Games | Choose specific games or allow all recognized games with exceptions. Set a limit for picture reviews. You can leave screen access off for ordinary chat. |
| Music | Enable music reactions. The detector runs on your PC. It doesn't upload your speaker audio. |

<details>
<summary><strong>Which keys do I need?</strong></summary>

You don't need every service. Start with the row that matches how you want to use Agnes.

| Feature | What to set up |
| :--- | :--- |
| Text chat | A key for your chosen AI, or a loaded model in **Ollama** or **LM Studio**. |
| Talk key | A microphone and a supported speech-to-text service. A local chat model alone doesn't transcribe your voice. |
| Spoken replies | Your own **Fish Audio** key. Optional free test tier, subject to fair-use limits. Each singer has a separate voice. |
| Questions about the screen | Screen permission and a model that accepts images. |

For local chat, start the server, load a model and choose **Check my setup** in Intelligence. If the server needs a token, enter it in the key field.

The [guided setup](https://yk730166-create.github.io/agnes-tachyon/#setup) walks through the key fields. Provider limits and costs can change. Check the provider's own dashboard for billing.

</details>

<details>
<summary><strong>What leaves my PC?</strong></summary>

- Keys saved in the app are stored in Windows Credential Manager. Don't paste them into chat or a report.
- When you use a cloud service, it receives the input it needs: your message, a voice recording for transcription, reply text for speech, or a picture for vision. Screen awareness is off until you enable it.
- Local music detection is separate from the microphone. The usage monitor tracks requests and lets you limit automatic picture reviews.
- The [36 questions in Setup Lab](https://yk730166-create.github.io/agnes-tachyon/#ask-agnes) play recorded answers. They don't need your AI key.

Read the [privacy guide](https://yk730166-create.github.io/agnes-tachyon/#privacy) before turning on screen access.

</details>

## Something broke?

Start with **Check my setup** or [search the fixes](https://yk730166-create.github.io/agnes-tachyon/#support). If an old copy won't start because of a `QtCore` error, run the latest installer again. You don't need to download a DLL separately.

If you're still stuck, [send me a bug report](https://yk730166-create.github.io/agnes-tachyon/contact.html?kind=bug) or [leave feedback](https://yk730166-create.github.io/agnes-tachyon/contact.html?kind=feedback). No GitHub account needed. Tell me **what you clicked, what you expected, and what happened instead**. The app version and the last error line help too. Leave out keys, private messages and anything personal.

---

**About this repo** · I keep the Windows builds in [Releases](https://github.com/yk730166-create/agnes-tachyon/releases). This repo hosts the guide, its playback files, the release history and credits. The desktop source and owner tools are private.

An unofficial, non-commercial fan app by **y4x5lol**. Agnes Tachyon and Umamusume belong to Cygames and their respective rightsholders. The original desktop character pack is by [Kritzkingvoid](https://github.com/Kritzkingvoid/Desktop_Gremlin). Hatsune Miku and Kagamine Rin belong to Crypton Future Media, INC. Their models are by cham ([Piapro](https://piapro.jp/license/pcl)). The voices are community models, not official performances.

[Project license](PROJECT_LICENSE.txt) · [Credits and notices](THIRD_PARTY_NOTICES.md) · [Asset notes](RIGHTS_AUDIT.md)
