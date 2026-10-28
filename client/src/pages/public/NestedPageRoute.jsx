import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import api from '../../services/api';
import Loading from '../../components/common/Loading';
import { useInitialData } from '../../context/InitialDataContext';
import { isFlexiblePageContent } from '../../utils/flexiblePage';
import SinglePage from './SinglePage';
import ServiceDetail from './ServiceDetail';
import Services from './Services';
import PPCPage from './PPCPage';
import About from './About';
import Contact from './Contact';
import GivingBack from './GivingBack';

const builtInPages = {
  'web-dev': ServiceDetail,
  seo: Services,
  'paid-ads': PPCPage,
  'pay-per-click': PPCPage,
  'ppc-advertising': PPCPage,
  'about-us': About,
  contact: Contact,
  'giving-back': GivingBack,
};

export default function NestedPageRoute() {
  const { '*': path } = useParams();
  const { pathname } = useLocation();
  const initialData = useInitialData();
  const initialPage = initialData.route?.pathname === pathname || initialData.route?.slug === path
    ? initialData.route.page : null;
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(!initialPage);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialPage) return;
    let cancelled = false;
    setLoading(true);
    setError('');
    // Keep hierarchical slugs in a query parameter. Encoded slashes in an
    // Express path parameter can be treated as route separators by proxies.
    api.get('/public/pages/slug', { params: { slug: path } })
      .then(({ data }) => { if (!cancelled) setPage(data.page); })
      .catch((failure) => { if (!cancelled) setError(failure.response?.status === 404 ? 'Page not found' : 'Failed to load page'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [path, initialPage]);

  if (loading) return <Loading />;
  if (error || !page) return <div className="container"><h2>{error || 'Page not found'}</h2></div>;
  const rendererSlug = page.slug.split('/').at(-1);
  const PageComponent = !isFlexiblePageContent(page.content) && Object.hasOwn(builtInPages, rendererSlug)
    ? builtInPages[rendererSlug] : SinglePage;
  return <PageComponent resolvedPage={page} />;
}
