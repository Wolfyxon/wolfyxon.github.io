import { getEmailAsync } from "@/data/protectedEmail";

export const dynamic = 'force-static';

export async function GET() {
    return new Response(
`Contact: mailto:${await getEmailAsync()}
Encryption: https://wolfyxon.github.io/pgp.txt
Preferred-Languages: en, pl
Expires: 2027-09-05T00:00:00.000Z

`);
}
