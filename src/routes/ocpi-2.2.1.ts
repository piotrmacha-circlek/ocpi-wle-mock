import {Router} from 'express';
import {ocpiSuccess} from "@ocpi-wle-mock/model/ocpi-response";
import {OcpiEndpoints} from "@ocpi-wle-mock/model/ocpi-versions";
import config from "@ocpi-wle-mock/config";
import {OcpiCredentials, ocpiCredentialsCpoRole} from "@ocpi-wle-mock/model/ocpi-credentials";

const router = Router();

router.get('/', (req, res) => {
  res.json(ocpiSuccess({
    version: '2.2.1',
    endpoints: [
      {
        identifier: 'credentials',
        role: 'SENDER',
        url: `${config.baseUrl}/ocpi/2.2.1/credentials`
      }
    ]
  } as OcpiEndpoints))
});

const clientCredentials = (token: string) => ({
  token,
  url: `${config.baseUrl}/ocpi/versions`,
  roles: [
    ocpiCredentialsCpoRole('PMA', 'PL', 'Piotr Macha CPO A'),
    ocpiCredentialsCpoRole('PMB', 'PL', 'Piotr Macha CPO B'),
    ocpiCredentialsCpoRole('PMC', 'PL', 'Piotr Macha CPO C'),
    ocpiCredentialsCpoRole('PMD', 'PL', 'Piotr Macha CPO D'),
    ocpiCredentialsCpoRole('PME', 'PL', 'Piotr Macha CPO E'),
    ocpiCredentialsCpoRole('PMF', 'PL', 'Piotr Macha CPO F'),
    ocpiCredentialsCpoRole('PMG', 'PL', 'Piotr Macha CPO G'),
    ocpiCredentialsCpoRole('PMI', 'PL', 'Piotr Macha CPO I'),
    ocpiCredentialsCpoRole('PMJ', 'PL', 'Piotr Macha CPO J'),
    ocpiCredentialsCpoRole('PMK', 'PL', 'Piotr Macha CPO K'),
    ocpiCredentialsCpoRole('PML', 'PL', 'Piotr Macha CPO L'),
    ocpiCredentialsCpoRole('PMM', 'PL', 'Piotr Macha CPO M'),
    ocpiCredentialsCpoRole('PMN', 'PL', 'Piotr Macha CPO N'),
  ]
} as OcpiCredentials);

router.get('/credentials', (req, res) => {
  const token = Buffer.from(req.header('Authorization')?.replace('Token ', '') || '', 'base64').toString('utf-8');
  res.json(ocpiSuccess(clientCredentials(token)))
})

router.post('/credentials', (req, res) => {
  const token = Buffer.from(req.header('Authorization')?.replace('Token ', '') || '', 'base64').toString('utf-8');
  res.json(ocpiSuccess(clientCredentials(token)))
})

router.put('/credentials', (req, res) => {
  const token = Buffer.from(req.header('Authorization')?.replace('Token ', '') || '', 'base64').toString('utf-8');
  res.json(ocpiSuccess(clientCredentials(token)))
})

export default router;