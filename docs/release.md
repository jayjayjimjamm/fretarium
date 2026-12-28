# Release procedure

1. Confirm `production` contains the intended fast-forward and is clean.
2. Run `npm ci`, format, lint, strict type check, coverage, Pages static build,
   static assertions, and the full Playwright matrix.
3. Confirm no same-origin route or build asset fails and no external runtime
   request is observed.
4. If a deployed release candidate is needed, have an authorized maintainer
   dispatch the Pages workflow for the exact revision, then run Lighthouse
   against the candidate and preserve its report as release evidence.
5. Verify every v1 route reloads offline after service-worker control.
6. Update `package.json`, `package-lock.json`, and `CHANGELOG.md` to the same
   version and date.
7. Commit and fast-forward `production`; do not force-push.
8. Create an annotated `vX.Y.Z` tag on the exact verified commit.
9. Publish a GitHub release with the verified test evidence. Publishing starts
   the Pages workflow, which checks out the released tag, builds and validates
   the production-root export, and deploys it.
10. Recheck the tag, release, deployed URL, CI, and final offline smoke.

Publishing a GitHub release is the only automatic production Pages trigger;
ordinary pushes to `production` or any other branch do not deploy the site. The
workflow also remains available through `workflow_dispatch` for an authorized
maintainer to deploy a selected branch or tag as a release candidate or as a
recovery path. Manual runs use the same root build, static validation, artifact
upload, and deployment jobs as release runs.

## Rollback

Do not move or delete a published release tag. If release content has a
regression, create a fix release with a higher semantic version and document the
change in the changelog.
