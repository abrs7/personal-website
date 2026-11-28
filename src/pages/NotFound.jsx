import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/ui/Header';
import Button from 'components/ui/Button';
import PageMeta from 'components/PageMeta';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageMeta title="404 - Page Not Found | Abraham Asrat" noindex />
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 pt-28">
        <div className="text-center max-w-md">
          <div className="flex justify-center mb-4">
            <h1 className="text-8xl font-bold text-primary/30">404</h1>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">Page Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>

            <Button
              variant="outline"
              iconName="Home"
              iconPosition="left"
              onClick={() => navigate('/')}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
