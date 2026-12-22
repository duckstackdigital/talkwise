// Search and AI metadata, generated from the same content as the page so the two can't drift apart.
import { about, hours, offices, serviceCategories, site, team, testimonials } from '@/content/site'

export const origin = 'https://talkwise.info'

const url = (path: string) => new URL(path, origin).href

export function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': url('/#website'),
        url: url('/'),
        name: site.name,
        inLanguage: 'en-ZA',
        publisher: { '@id': url('/#practice') },
      },
      {
        '@type': 'MedicalBusiness',
        '@id': url('/#practice'),
        name: site.name,
        legalName: site.practice,
        url: url('/'),
        image: url('/og.jpg'),
        logo: url('/favicon.png'),
        description: about,
        slogan: site.motto,
        foundingDate: String(site.established),
        telephone: `+${site.whatsappNumber}`,
        areaServed: { '@type': 'City', name: 'Pretoria' },
        department: offices.map((office) => ({ '@id': url(`/#office-${office.id}`) })),
        employee: team.map((member) => ({
          '@type': 'Person',
          name: member.name,
          jobTitle: member.role,
          image: url(member.photo),
          description: member.bio,
          knowsAbout: member.focus,
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Speech and language therapy services',
          itemListElement: serviceCategories.map((category) => ({
            '@type': 'OfferCatalog',
            name: category.label,
            itemListElement: category.services.map((service) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: service.title, description: service.description },
            })),
          })),
        },
      },
      ...offices.map((office) => ({
        '@type': 'MedicalBusiness',
        '@id': url(`/#office-${office.id}`),
        name: `${site.name} ${office.name}`,
        parentOrganization: { '@id': url('/#practice') },
        url: url('/#offices'),
        image: url('/og.jpg'),
        telephone: `+${site.whatsappNumber}`,
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: hours.days,
          opens: hours.opens,
          closes: hours.closes,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: office.street,
          addressLocality: office.suburb,
          addressRegion: 'Gauteng',
          postalCode: office.postalCode,
          addressCountry: 'ZA',
        },
      })),
    ],
  }
}

// https://llmstxt.org: a plain-text summary for AI assistants.
export function llmsText() {
  const services = serviceCategories
    .map((c) => `### ${c.label}\n${c.services.map((s) => `- ${s.title}: ${s.description}`).join('\n')}`)
    .join('\n\n')
  const people = team.map((m) => `### ${m.name}\n${m.role}.${m.bio ? `\n\n${m.bio}` : ''}`).join('\n\n')
  const quotes = testimonials.map((t) => `> ${t.quote}\n>\n> ${t.author}`).join('\n\n')

  return `# ${site.name}

> Speech and language therapy practice (${site.practice}), established ${site.established}.

${about}

## Offices
${offices.map((o) => `- ${o.name}: ${o.street}, ${o.suburb}, ${o.city}, ${o.postalCode}`).join('\n')}

Opening hours: ${hours.label}

## Contact
- Website: ${url('/')}
- WhatsApp: +${site.whatsappNumber} (https://wa.me/${site.whatsappNumber})

## Services

${services}

## Therapists

${people}

## What parents say

${quotes}
`
}
