# Releasing Soapbook

## Review the release tree

Review the tracked files, generated site and Research JSON export. Look for
private links or paths, real workspace records and backups, credentials,
unnecessary personal details, and third-party material. Keep publisher links and
Soapbook's own appraisals. Review any new calculation inputs against the
[research publication policy](RESEARCH_RIGHTS.md#research-publication-policy).
Keep the project license, copyright notice, artwork dedication and bundled
third-party notices with the release.

## Start the first public repository

From the verified release commit, export the tree into an empty directory outside
the existing checkout. Run these commands from the source checkout and use a new
directory name if `../soapbook-public` already exists.

```bash
mkdir ../soapbook-public
git archive --format=tar 'HEAD^{tree}' | tar -xf - -C ../soapbook-public
cd ../soapbook-public
git init -b main
```

The tree archive contains the committed files without commit or author history.
Set the intended public author name and GitHub no-reply email for the new
checkout before committing. Check `git var GIT_AUTHOR_IDENT` and
`git var GIT_COMMITTER_IDENT` locally. Stage the files, review the staged file
list, and commit. Push that commit to a new empty GitHub repository. Review any
old branch, tag or history separately before publishing it.

## Verify and package

Run the checks from a fresh clone. When testing an extracted source archive, run
the npm commands and compare `public/` against a fresh extraction. GitHub Actions
runs the install, lint, format, test, build and notice checks on pushes to
`main` and manual runs from `main`. Contributors can use the local checks below
before opening a pull request. An upstream repository Actions policy allows
only `push` and `workflow_dispatch` events, including when a pull request
proposes a new workflow file.

```bash
npm ci
npm run lint
npm run format:check
npm test
npm run build
git diff --exit-code -- public/
npm audit
```

The build regenerates the bundled license, notices and research rights review.
If the build modifies a generated file, review the source material that caused
the difference, commit the correct outputs, and rebuild from that commit.
Compare the files in `dist/` with the expected scripts, styles, fonts, artwork
and notices. Build `dist/` for each release from the corresponding source commit.

## Publish to GitHub Pages

1. In the new public repository, open **Settings → Pages** and set
   **Build and deployment → Source** to **GitHub Actions**.
2. In **Actions → Check Soapbook**, select **Run workflow**, choose `main`,
   and start the run. This checks the source and publishes only `dist/` after
   the checks pass. Pushes to `main` run the checks without publishing.
3. Open the URL from the **Publish to GitHub Pages** job, compare the served
   files with the Pages artifact, and run the checks below. For later releases,
   run the same workflow from `main`.

The relative Vite asset base works at both a repository subpath and a domain
root. The Pages workflow uses the repository ID for its workspace key so
separately built Soapbook projects on one `github.io` origin use different keys.
Use a backup to move a workspace from a preview or another build. Pages on the
same origin can still access each other's browser storage.

[GitHub Pages publishing setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow)

## Check the public deployment

- For other static hosts, publish the contents of `dist/` over HTTPS. Verify
  that the served files match the built artifacts. Use a separate origin for a
  private workspace and transfer records with a backup if needed. See
  [hosting multiple copies](STORAGE.md#hosting-multiple-copies).
- In a fresh, signed-out browser at the public URL, check initial load, a direct
  Manual or Research link, and the license and research notices from About.
  Confirm the public source repository and its license and notice links also
  work without signing in. Retain primary source links even when the publisher
  requires a subscription.
- With disposable records, edit and reload a recipe, export a workspace backup,
  and import a test backup. Verify the replacement and the safety copy. Check
  for console errors and failed requests.
- Record the tested browsers and assistive technologies in the
  [validation record](VALIDATION.md). For the first public deployment, include
  Safari on macOS and iOS and test the page finder, calculation controls,
  timeline readouts and backup confirmation with a screen reader where
  available. Record any coverage gaps explicitly.
