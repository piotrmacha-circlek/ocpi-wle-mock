import app from '@ocpi-wle-mock/app';
import config from '@ocpi-wle-mock/config';

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});