/** Every form on the public website. The admin panel is built from this list. */
export const forms = [
  {
    id: 'admission-enquiry',
    name: 'Admission Enquiry',
    page: '/admission-enquiry',
    fields: ['Parent Name', 'Student Name', 'Phone Number', 'Email', 'Applying for Class', 'Message'],
  },
  {
    id: 'contact',
    name: 'Contact Us',
    page: '/contact',
    fields: ['Name', 'Phone', 'Email', 'Message'],
  },
  {
    id: 'fee-enquiry',
    name: 'Fee Structure Enquiry',
    page: '/fee-structure',
    fields: ['Name', 'Class', 'Phone No.'],
  },
  {
    id: 'referral',
    name: 'Refer a Friend',
    page: '/refer-a-friend',
    fields: ['Your Name', 'Your Number', 'Your Email', 'Referral Person’s Name', 'Referral Person’s Number', 'Message'],
  },
  {
    id: 'admission-form',
    name: 'Admission Form',
    page: '/admission-form',
    fields: ['Class', 'Child’s details', 'Address', 'Father / Mother details', 'Declaration'],
  },
] as const

export type FormId = (typeof forms)[number]['id']

export const getForm = (id: FormId) => forms.find((form) => form.id === id)!
