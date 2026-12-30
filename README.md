# Benny's portfolio

One long page: a hello, about me, a room with a computer that holds the projects, a matatu that carries the posters,
a piano you can play, and a flower with a contact form. Built with Next.js and React.

![The name Benny in large glass letters that stretch and move around a 3D portrait](docs/media/hero.gif)

## A look around

### About me

![The About me section with an introduction and an ID badge](docs/media/about.jpg)

### Work

Scroll into the room, go into the computer, and open a project from the dock.

![The view zooms from a 3D room into its computer, then the Seatly project opens](docs/media/work.gif)

### Posters

A matatu drives in and carries the posters past.

![A red matatu drives in and its windows scroll through event posters](docs/media/posters.gif)

### Music

![A red and black grand piano with a button that plays Amazing Grace](docs/media/music.jpg)

### Contact

![A red flower blooms and a contact form appears over it](docs/media/contact.gif)

### On a phone

![Four phone screens: the hello, the work room, the matatu and the contact card](docs/media/phone.jpg)

## Run it

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Deploy on Netlify

1. In [Netlify](https://app.netlify.com), choose Add new project, then Import an existing project, and pick this
   repository from GitHub.
2. Leave the build settings as Netlify fills them in (`npm run build`, publish directory `.next`).
3. Add the two variables below, then deploy.

Every push to `main` deploys again.

## Receive messages from the contact form

1. Make a free account at [resend.com](https://resend.com) with the address where the messages should arrive.
2. In Resend, create an API key.
3. On Netlify, open the project, then Project configuration, Environment variables, and add:
   - `RESEND_API_KEY`: the key from step 2
   - `CONTACT_TO_EMAIL`: the address from step 1
4. Under Deploys, trigger a new deploy, and send yourself a message.

To test it on your own computer, make a file named `.env.local` with the same two values. That file never goes
to GitHub. Without your own domain, Resend only delivers to the address of the Resend account itself, which is all this
form needs. Once you have a domain there, set `CONTACT_FROM_EMAIL` too.

## Where things are

| Folder | What is in it |
| --- | --- |
| `content/` | Every word, date, link and measurement, once for the desktop page and once for the phone page |
| `components/desktop`, `components/phone` | The layout of each section |
| `components/Site.tsx`, `lib/fit.ts` | Choose the desktop or phone page and fit it to the window |
| `lib/engine/` | The movement: one file per section |
| `app/api/contact/` | Sends the contact form |
| `public/films`, `public/sounds` | The 3D films, frame by frame, and the recordings |
| `public/projects/` | The pages shown inside the project windows |

Some text also sits directly in `components/`. If you change a line, search for it in the whole project: the desktop and
phone pages each have their own copy, and `Lens.jsx` holds the copy seen through the glass cursor.

## Credits

Piano recording: [Salamander Grand](https://sfzinstruments.github.io/pianos/salamander) by Alexander Holm,
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Fonts: Anybody, Instrument Sans, Nunito and Outfit, under the
SIL Open Font License (`public/fonts/LICENSES.txt`).
