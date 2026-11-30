import {requireChatGPTUser} from './chatgpt-auth';
import Radar from './radar';
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/');return <Radar/>;}
