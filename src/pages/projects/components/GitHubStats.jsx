import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';

const GITHUB_USER = 'abrs7';
const LANGUAGE_COLORS = {
  Python: '#3776ab',
  JavaScript: '#f7df1e',
  Java: '#ed8b00',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Go: '#00add8',
  Kotlin: '#a97bff',
};

const colorFor = (language, index) =>
  LANGUAGE_COLORS[language] || ['#64748b', '#94a3b8', '#475569', '#cbd5e1'][index % 4];

const relativeTime = (isoDate) => {
  const then = new Date(isoDate).getTime();
  if (Number.isNaN(then)) return '';
  const seconds = Math.max(0, Math.floor((Date.now() - then) / 1000));
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [label, size] of units) {
    const value = Math.floor(seconds / size);
    if (value >= 1) return `${value} ${label}${value > 1 ? 's' : ''} ago`;
  }
  return 'just now';
};

const describeEvent = (event) => {
  const repo = event.repo?.name?.split('/')?.pop() || 'repository';
  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.commits?.length || 0;
      const message = event.payload?.commits?.[0]?.message?.split('\n')[0];
      return {
        type: 'commit',
        repo,
        message: message || `Pushed ${count} commit${count === 1 ? '' : 's'}`,
      };
    }
    case 'PullRequestEvent':
      return {
        type: 'pr',
        repo,
        message: `${event.payload?.action === 'closed' ? 'Closed' : 'Opened'} PR: ${
          event.payload?.pull_request?.title || 'pull request'
        }`,
      };
    case 'ReleaseEvent':
      return {
        type: 'release',
        repo,
        message: `Released ${event.payload?.release?.tag_name || 'a new version'}`,
      };
    case 'CreateEvent':
      return {
        type: 'create',
        repo,
        message: `Created ${event.payload?.ref_type || 'repository'}${
          event.payload?.ref ? ` “${event.payload.ref}”` : ''
        }`,
      };
    case 'WatchEvent':
      return { type: 'star', repo, message: `Starred ${repo}` };
    default:
      return null;
  }
};

const getActivityIcon = (type) => {
  switch (type) {
    case 'commit':
      return 'GitCommit';
    case 'pr':
      return 'GitPullRequest';
    case 'release':
      return 'Tag';
    case 'create':
      return 'GitBranch';
    case 'star':
      return 'Star';
    default:
      return 'Activity';
  }
};

const GitHubStats = () => {
  const [state, setState] = useState({ status: 'loading', data: null });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const [reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`),
          fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`),
        ]);

        if (!reposRes.ok) throw new Error('GitHub API unavailable');

        const repos = await reposRes.json();
        const events = eventsRes.ok ? await eventsRes.json() : [];
        if (cancelled || !Array.isArray(repos)) return;

        const ownRepos = repos.filter((repo) => !repo.fork);
        const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const totalForks = ownRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

        const languageCounts = ownRepos.reduce((acc, repo) => {
          if (repo.language) acc[repo.language] = (acc[repo.language] || 0) + 1;
          return acc;
        }, {});
        const languageTotal = Object.values(languageCounts).reduce((a, b) => a + b, 0);
        const languages = Object.entries(languageCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count], index) => ({
            name,
            percentage: Math.round((count / languageTotal) * 100),
            color: colorFor(name, index),
          }));

        const recentActivity = events
          .map((event) => {
            const described = describeEvent(event);
            return described ? { ...described, id: event.id, timestamp: relativeTime(event.created_at) } : null;
          })
          .filter(Boolean)
          .slice(0, 4);

        setState({
          status: 'ready',
          data: { totalRepos: ownRepos.length, totalStars, totalForks, languages, recentActivity },
        });
      } catch {
        if (!cancelled) setState({ status: 'error', data: null });
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // Rather than show placeholder numbers, link to the profile when the live
  // data cannot be loaded.
  if (state.status === 'error') {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Github" size={24} className="text-foreground" />
            <h2 className="text-xl font-bold text-foreground">GitHub Activity</h2>
          </div>
          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline inline-flex items-center gap-1"
          >
            View profile
            <Icon name="ExternalLink" size={14} />
          </a>
        </div>
      </div>
    );
  }

  if (state.status === 'loading') {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="Github" size={24} className="text-foreground" />
          <h2 className="text-xl font-bold text-foreground">GitHub Activity</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 bg-muted/30 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const { totalRepos, totalStars, totalForks, languages, recentActivity } = state.data;

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="Github" size={24} className="text-foreground" />
          <h2 className="text-xl font-bold text-foreground">GitHub Activity</h2>
        </div>
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:underline inline-flex items-center gap-1"
        >
          @{GITHUB_USER}
          <Icon name="ExternalLink" size={14} />
        </a>
      </div>

      {/* Stats Grid — live values from the public GitHub API */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <div className="text-2xl font-bold text-primary">{totalRepos}</div>
          <div className="text-sm text-muted-foreground">Public Repos</div>
        </div>
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <div className="text-2xl font-bold text-warning">{totalStars}</div>
          <div className="text-sm text-muted-foreground">Stars</div>
        </div>
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <div className="text-2xl font-bold text-accent">{totalForks}</div>
          <div className="text-sm text-muted-foreground">Forks</div>
        </div>
      </div>

      {/* Language Distribution */}
      {languages.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-1">Language Distribution</h3>
          <p className="text-xs text-muted-foreground mb-3">
            Share of public repositories by primary language
          </p>
          <div className="space-y-3">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 w-24">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span className="text-sm font-medium text-foreground truncate">{lang.name}</span>
                </div>
                <div className="flex-1 bg-muted/30 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-10 text-right">
                  {lang.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {recentActivity.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3">Recent Public Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 bg-muted/20 rounded-lg">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Icon name={getActivityIcon(activity.type)} size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-sm font-medium text-foreground truncate">{activity.repo}</span>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{activity.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground break-words">{activity.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GitHubStats;
