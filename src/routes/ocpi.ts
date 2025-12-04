import { Router } from 'express';
import {ocpiSuccess} from "@ocpi-wle-mock/model/ocpi-response";
import {OcpiVersions} from "@ocpi-wle-mock/model/ocpi-versions";
import config from "@ocpi-wle-mock/config";

const router = Router();

router.get('/versions', (req, res) => {
  res.json(ocpiSuccess([{
    version: '2.2.1',
    url: `${config.baseUrl}/ocpi/2.2.1`
  }] as OcpiVersions))
});

export default router;