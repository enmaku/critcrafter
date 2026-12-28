<script setup>
/**
 * What the site stores, where, who can read it and how to delete it (#805), at /privacy. Every statement here describes the
 * code: change the page when what is stored, who may read it (firestore.rules) or what a deletion removes changes.
 */
import { LIBRARY_PATH } from '../critcrafter/editor/library/paths.js'
</script>
<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense no-caps icon="arrow_back" label="CritCrafter" to="/" class="q-mr-sm" />
        <q-toolbar-title class="text-subtitle1">Privacy</q-toolbar-title>
      </q-toolbar>
    </q-header>
    <q-page-container>
      <q-page class="q-pa-lg q-mx-auto" style="max-width:860px">
        <p>This page covers the CritCrafter character editor. Its account is shared with the Time Tracker and Game Manager apps at <a class="text-light-blue-3" href="https://focusdisorder.com/privacy">focusdisorder.com</a>, which have their own privacy page.</p>

        <h2 class="text-h6 q-mb-xs">Stored in your browser</h2>
        <p>This stays on your device. It is kept until you delete it or clear this site's data in your browser.</p>
        <ul>
          <li><b>CritCrafter characters saved in this browser</b>, with their table state: Hit Points, conditions, spell slots spent and the like. They are not uploaded.</li>
          <li><b>Your library</b>: empty folders, the steady condition colours setting, and a note of any move between browser and cloud that was interrupted.</li>
          <li><b>A list of your cloud characters</b> (name, level, class, ancestry, heritage, folder and when each was edited), so that it can be shown after you sign out. On a shared computer, clear the site's data when you are done.</li>
          <li><b>A copy of the rules</b>, so they aren't downloaded again.</li>
          <li><b>Your sign-in</b>, until you sign out.</li>
        </ul>

        <h2 class="text-h6 q-mb-xs">Stored in the cloud</h2>
        <p>Cloud data is kept in Google Firebase. No character goes there until you sign in and save it to the cloud.</p>
        <ul>
          <li><b>Your account</b>: your email address and how you sign in. Signing in with Google gives the account your Google name and picture. Signing in with email gives Firebase your password; the site does not keep it.</li>
          <li><b>CritCrafter cloud characters</b>: the character as last saved, including its name and anything you typed into it, with its folder and save settings.</li>
          <li><b>Table state</b> of cloud characters, kept beside each one.</li>
        </ul>

        <h2 class="text-h6 q-mb-xs">Who can read a shared character</h2>
        <p><b>Every character saved to the cloud has a viewer link. Anyone who has a viewer link can read that character</b>, without signing in, as it was last saved. Each save updates what the link shows. Table state is not part of it.</p>
        <p>Viewer links are not listed anywhere, so people find a character only through a link that was passed on. <b>New link</b> replaces a link and the old one stops working. Deleting the character, or moving it back to your browser, takes its link down. Copies that others have already saved stay with them.</p>

        <h2 class="text-h6 q-mb-xs">Who else can read your data</h2>
        <ul>
          <li>The rest of your CritCrafter cloud data can be read only by your account, with the exception below.</li>
          <li>The person who runs this site administers the database and can see what is stored in it.</li>
        </ul>

        <h2 class="text-h6 q-mb-xs">Other companies involved</h2>
        <ul>
          <li><b>GitHub Pages</b> serves the site.</li>
          <li><b>Google</b> provides Firebase (sign-in, database and server functions) and the fonts.</li>
        </ul>

        <h2 class="text-h6 q-mb-xs">Deleting your cloud characters</h2>
        <p>In the <router-link class="text-light-blue-3" :to="LIBRARY_PATH">CritCrafter editor</router-link>, sign in, open the account menu, choose <b>Account…</b>, then <b>Delete my cloud characters</b>. This deletes every cloud character with its table state and viewer link. Your account, your browser characters, and any Time Tracker and Game Manager data stay. To delete one character, delete it in the library.</p>

        <h2 class="text-h6 q-mb-xs">Deleting your account</h2>
        <p>In the same <b>Account…</b> window, choose <b>Delete my account</b> and confirm with Google or your password. This works for Time Tracker and Game Manager users too. It deletes, for good:</p>
        <ul>
          <li>your CritCrafter cloud characters, their table state and viewer links;</li>
          <li>everything in Time Tracker, including client invoice links;</li>
          <li>everything in Game Manager;</li>
          <li>the account itself.</li>
        </ul>
        <p>If it stops partway, try again to finish.</p>
        <p>What it does not delete:</p>
        <ul>
          <li>anything stored in your browsers, on this or any other device;</li>
          <li>copies of your characters that others saved, and files you exported;</li>
          <li>a line in the server's log saying that the account with your internal account number was deleted.</li>
        </ul>
        <p><b>Sign out on your other devices first.</b> A device that is still signed in can keep writing to the database for up to an hour, and could save data again under the deleted account.</p>

        <h2 class="text-h6 q-mb-xs">Questions</h2>
        <p>Contact details are on the <a class="text-light-blue-3" href="https://focusdisorder.com/about">About page</a>.</p>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
