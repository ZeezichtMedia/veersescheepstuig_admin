import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'ac66g3f5',
    dataset: 'production'
  },
  /**
   * Vaste hostname van de hoofdstudio (veersesveersescheepstuigcms.sanity.studio),
   * zodat `sanity deploy` altijd naar dezelfde studio gaat en niet meer vraagt.
   */
  studioHost: 'veersesveersescheepstuigcms',
  deployment: {
    /**
     * Vaste app-id van de hoofdstudio, zodat `sanity deploy` niet meer naar
     * de applicatie vraagt.
     */
    appId: 'qwvn9wlu1jajtad6j3t88t80',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  }
})
