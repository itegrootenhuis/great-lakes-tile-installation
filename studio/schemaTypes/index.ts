import {contactPage} from './documents/contact-page'
import {homePage} from './documents/home-page'
import {quotePage} from './documents/quote-page'
import {siteSettings} from './documents/site-settings'
import {feature} from './objects/feature'

export const schemaTypes = [siteSettings, homePage, contactPage, quotePage, feature]

export const singletonTypes = ['siteSettings', 'homePage', 'contactPage', 'quotePage'] as const
