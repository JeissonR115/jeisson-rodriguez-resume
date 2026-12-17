import profile from './profile.json';

type ProfileCertificate = (typeof profile.certifications)[number];

export type { ProfileCertificate as default };
