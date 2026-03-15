<p align="center">
  <img src="/public/favicon.svg" width="50" alt="Logo" />
</p>
<h1 align="center">Isaack Joshua Portfolio</h1>

Forked and customized developer portfolio built with [Remix](https://remix.run/),
[Three.js](https://threejs.org/), and [Framer Motion](https://www.framer.com/motion/).

Profile:
- Name: Isaack Joshua
- Title: AI/ML Developer
- Location: Tanzania
- LinkedIn: https://www.linkedin.com/in/isaack-joshua-7277ba29a/
- WhatsApp: +255761638781
- GitHub: https://github.com/Isaackjoshua

## Install & run

Make sure you have nodejs `19.9.0` or higher and npm `9.6.3` or higher installed. Install dependencies with:

```bash
npm install
```

Once it's done start up a local server with:

```bash
npm run dev
```

To view the components storybook:

```bash
npm run dev:storybook
```

## Deployment

I've set up the site using Cloudflare for hosting. Deploy the site to Cloudflare Pages:

```bash
npm run deploy
```

## Permissions

This project is based on an open-source template. If you reuse it, please follow the original
license terms and modify it to reflect your own work and identity.

## FAQs

<details>
  <summary>How do I change the color on the <code>DisplacementSphere</code> (blobby rotating thing in the background).</summary>
  
  You'll need to edit the fragment shader. [Check out this issue for more details](https://github.com/HamishMW/portfolio/issues/19#issuecomment-870996615).
</details>

<details>
  <summary>How do I get the contact form to work?</summary>
  
  To get the contact form working create an AWS account and set up SES (Simple Email service). Then plug in your details into `.dev.vars.example` and rename it to `.dev.vars`. You'll also need to add these as enviroment variables in the Cloudflare dashboard for it to work in production. Or if you don't mind sending through gmail use [nodemailer](https://nodemailer.com/) instead.
</details>
