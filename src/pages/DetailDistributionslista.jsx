import { useEffect } from 'react';

const wfPageId = '6a2978f4eee6b8a5fd291759';
const pageTitle = 'Copy of CITYREKLAM';

const html = `

`;

export default function DetailDistributionslista() {
  useEffect(() => {
    document.documentElement.setAttribute('data-wf-page', wfPageId);
    document.title = pageTitle;
  }, []);

  return <div dangerouslySetInnerHTML={{__html: html}} />;
}
