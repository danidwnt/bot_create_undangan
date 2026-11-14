import { switchSite } from '../config.js';
import { ZeyaAuth } from '../zeya/auth.js';
import { ZeyaInvitation } from '../zeya/invitation.js';

switchSite('invmoment');
const auth = new ZeyaAuth();
const inv = new ZeyaInvitation(auth);

const list = await inv.listInvitations();
console.log('Total invitations:', list.length);
console.log('Recent 5 invitations:', JSON.stringify(list.slice(0, 5), null, 2));
