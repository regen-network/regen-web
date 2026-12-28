# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.14.3](https://github.com/regen-network/regen-web/compare/v2.14.2...v2.14.3) (2026-12-28)

### Bug Fixes

- link projects to their on-chain ID through dedicated endpoint ([#2851](https://github.com/regen-network/regen-web/issues/2851)) ([49fa978](https://github.com/regen-network/regen-web/commit/49fa978dade1fcf6253fa0dde54b4d9b1f707892))
- make publish retries safe once the project is on chain ([fd386dc](https://github.com/regen-network/regen-web/commit/fd386dcd56608942e5f9ed9d487c1a9f6408cf60))
- open the public profile by account ID for email accounts ([#2847](https://github.com/regen-network/regen-web/issues/2847)) ([85b3a53](https://github.com/regen-network/regen-web/commit/85b3a530be31f3ef87dfb67d45df2d8898977bb7))
- start at most one login when switching accounts in Keplr ([#2852](https://github.com/regen-network/regen-web/issues/2852)) ([848ec56](https://github.com/regen-network/regen-web/commit/848ec56fc46ce9b604927fd3564113f68fdc1250))
- translate the review page note for projects already on chain ([4d826a1](https://github.com/regen-network/regen-web/commit/4d826a111fb9957963dcca91bcb08cab66cd1ed4))

## [2.14.2](https://github.com/regen-network/regen-web/compare/v2.14.1...v2.14.2) (2026-12-21)

### Bug Fixes

- check links users write before rendering them ([#2849](https://github.com/regen-network/regen-web/issues/2849)) ([b3f9b85](https://github.com/regen-network/regen-web/commit/b3f9b85da0361a6d7351cf6e25063430a49805d0))
- sanitize user-written HTML before rendering it ([#2848](https://github.com/regen-network/regen-web/issues/2848)) ([f38625c](https://github.com/regen-network/regen-web/commit/f38625c133ef81fd88bd8a5cc8f723166abee39c))

## [2.14.1](https://github.com/regen-network/regen-web/compare/v2.14.0...v2.14.1) (2026-11-26)

### Bug Fixes

- APP-913 disable 'save credit card' if Link is used ([#2835](https://github.com/regen-network/regen-web/issues/2835)) ([48c6e61](https://github.com/regen-network/regen-web/commit/48c6e61623ba486af52bb86dc1bc7e49e82d2218))
- hardcoded saveDisabled ([393aee4](https://github.com/regen-network/regen-web/commit/393aee43fee831bc8935ff6ce3c3d6ff3986dd80))
- read member emails from account.email instead of the private schema ([#2844](https://github.com/regen-network/regen-web/issues/2844)) ([9144a75](https://github.com/regen-network/regen-web/commit/9144a75181a13752acfccfa1e71b455d59215eeb))
- send session and CSRF token when generating IRIs ([#2845](https://github.com/regen-network/regen-web/issues/2845)) ([b8e954b](https://github.com/regen-network/regen-web/commit/b8e954b9bdfdf6f8d6198b76b7edf0285a76a3c3))
- server-side rendering ([#2846](https://github.com/regen-network/regen-web/issues/2846)) ([93ce088](https://github.com/regen-network/regen-web/commit/93ce08817b264a53148b2f847b729a61945e9b6d))
- use || instead of ?? to support empty string case in ProjectMetadata creditClassId declaration ([#2840](https://github.com/regen-network/regen-web/issues/2840)) ([3a119ad](https://github.com/regen-network/regen-web/commit/3a119ad88465a6119646f34abe7660717c9f3ada))

# [2.14.0](https://github.com/regen-network/regen-web/compare/v2.13.1...v2.14.0) (2026-05-21)

### Bug Fixes

- APP-885 Disallow migrating to org for draft on chain projects ([#2826](https://github.com/regen-network/regen-web/issues/2826)) ([06928d5](https://github.com/regen-network/regen-web/commit/06928d5d2effe21061c807a6e1b4fc1f00266d6e))
- APP-894 offchain project image not displayed in project cards ([#2821](https://github.com/regen-network/regen-web/issues/2821)) ([8ca1954](https://github.com/regen-network/regen-web/commit/8ca19544e8ac9f6531742624205b04590de84eb0))
- APP-896 keplr wallet image size in ConnectWalletModal ([#2823](https://github.com/regen-network/regen-web/issues/2823)) ([80adf9d](https://github.com/regen-network/regen-web/commit/80adf9d928405dbc8584954f132fc4d0a4babc65))
- APP-898 mobile menu toggle ([#2824](https://github.com/regen-network/regen-web/issues/2824)) ([3ccd98e](https://github.com/regen-network/regen-web/commit/3ccd98ec28647a298912cf53f1fc22f5b6679fb8))
- APP-901 discrepancy between prices on /projects and project page ([#2825](https://github.com/regen-network/regen-web/issues/2825)) ([ae37c66](https://github.com/regen-network/regen-web/commit/ae37c664921bc53859f1b70def27f063d96b2411))
- APP-915 i18n small issues ([#2833](https://github.com/regen-network/regen-web/issues/2833)) ([67e8d25](https://github.com/regen-network/regen-web/commit/67e8d25e2c020dfc918527e88a9bd08dbc407119))

### Features

- APP-855 implement data posts table in dashboard projects ([#2810](https://github.com/regen-network/regen-web/issues/2810)) ([abdeebd](https://github.com/regen-network/regen-web/commit/abdeebd5a8a799ad950667cdcc33bb06f759a4ab))
- APP-869 multi org support ([#2820](https://github.com/regen-network/regen-web/issues/2820)) ([ee91c75](https://github.com/regen-network/regen-web/commit/ee91c75a4160e202bb7bb7bedf2e0c7acf0b78b5))
- APP-882 Update author role permissions ([#2811](https://github.com/regen-network/regen-web/issues/2811)) ([98e3a16](https://github.com/regen-network/regen-web/commit/98e3a1608f3b091d6c05bcd704c1dfcc3014708e))
- APP-887 Change "edit project" on project page ([#2812](https://github.com/regen-network/regen-web/issues/2812)) ([4e16487](https://github.com/regen-network/regen-web/commit/4e164871d5dd42515532458450cb39ed83b367cb))
- APP-891 allow creation of fiat sell orders from internal RND account ([#2831](https://github.com/regen-network/regen-web/issues/2831)) ([e551000](https://github.com/regen-network/regen-web/commit/e551000f48476f4589fee0a64a38bce058d3148e))

## [2.13.1](https://github.com/regen-network/regen-web/compare/v2.13.0...v2.13.1) (2026-04-30)

### Bug Fixes

- getAssigned query and other related fixes ([0abf3c9](https://github.com/regen-network/regen-web/commit/0abf3c9711fea03aaf3db6044fe1ec91a3caf7e3))

# [2.13.0](https://github.com/regen-network/regen-web/compare/v2.12.2...v2.13.0) (2026-04-07)

### Bug Fixes

- APP-868 close project edit/create ([#2801](https://github.com/regen-network/regen-web/issues/2801)) ([933c7f6](https://github.com/regen-network/regen-web/commit/933c7f6ba6518818933dec53274018de89b4e3e0))
- APP-873 image not showing on post page ([#2805](https://github.com/regen-network/regen-web/issues/2805)) ([653d889](https://github.com/regen-network/regen-web/commit/653d889d7ca522e31fcaf59a635e2c7e21a6aa35))
- APP-875 disable create org and fix dashboard when using wallet connect ([#2804](https://github.com/regen-network/regen-web/issues/2804)) ([f8a734d](https://github.com/regen-network/regen-web/commit/f8a734dd7edf8c901992f600fdd5a14c2473e350))
- APP-881 text to reflect what author can do ([#2803](https://github.com/regen-network/regen-web/issues/2803)) ([16bd8f4](https://github.com/regen-network/regen-web/commit/16bd8f4a0eba7527d363064131c4fc261ae73dc9))
- create project from web2 account ([#2817](https://github.com/regen-network/regen-web/issues/2817)) ([4d15710](https://github.com/regen-network/regen-web/commit/4d1571094842a1933d2a583c12ab7e1f244a6cb7))
- revert project roles strings to plain english ([#2807](https://github.com/regen-network/regen-web/issues/2807)) ([03f8b88](https://github.com/regen-network/regen-web/commit/03f8b88abe1f093861648ce72cb0448e8d272165))

### Features

- APP-799 support for data post multi-user editing ([#2793](https://github.com/regen-network/regen-web/issues/2793)) ([b382b6a](https://github.com/regen-network/regen-web/commit/b382b6afbbf5a4c4bfd2528972395d07d9c83dc8))
- APP-859 tooltips for collaborator and member tables ([#2800](https://github.com/regen-network/regen-web/issues/2800)) ([bf25a73](https://github.com/regen-network/regen-web/commit/bf25a731d839500766d124a80d946a1638ffb102))
- APP-886 Add buy credits button to Terrasos project pages, if sell orders exist. ([#2813](https://github.com/regen-network/regen-web/issues/2813)) ([3829bdc](https://github.com/regen-network/regen-web/commit/3829bdce0b344984ef4b59ba5ef68bbf19ece6c9))

## [2.12.2](https://github.com/regen-network/regen-web/compare/v2.12.1...v2.12.2) (2026-03-24)

### Bug Fixes

- migrate project to org ([aaace2f](https://github.com/regen-network/regen-web/commit/aaace2f99f4c46c7e198cb14f80fb9840d98b71b))

## [2.12.1](https://github.com/regen-network/regen-web/compare/v2.12.0...v2.12.1) (2026-02-23)

### Bug Fixes

- dao rbam alpha2 version ([#2808](https://github.com/regen-network/regen-web/issues/2808)) ([65bdd85](https://github.com/regen-network/regen-web/commit/65bdd85d6d0beca6edf374325ec00bd660a1e494))
- NEXT_PUBLIC_PRE_PROPOSE_SINGLE_CODE_ID ([eb477f2](https://github.com/regen-network/regen-web/commit/eb477f205b25ad9874ad8dceb5fb7875b14962d1))
- org enabled ui ([bbfa952](https://github.com/regen-network/regen-web/commit/bbfa952fa5cb0398f0db77bbc158e9ef2797bb15))
- rm role_id ([acba64b](https://github.com/regen-network/regen-web/commit/acba64bf98139630fe148f3b29f62131be998c26))

# [2.12.0](https://github.com/regen-network/regen-web/compare/v2.11.1...v2.12.0) (2026-02-10)

### Bug Fixes

- APP-737 empty state email profile ([#2717](https://github.com/regen-network/regen-web/issues/2717)) ([3fe3703](https://github.com/regen-network/regen-web/commit/3fe370332e74223f7e0ba551db5e938bd1edd6ab))
- APP-755 handle invalid Stripe amount errors from backend ([#2715](https://github.com/regen-network/regen-web/issues/2715)) ([21d91e8](https://github.com/regen-network/regen-web/commit/21d91e8eeaf86d6f18f8f70e898a03777bf220e9))
- APP-759 success modal missing after creating a sell order from sell dashboard ([#2774](https://github.com/regen-network/regen-web/issues/2774)) ([02c8e05](https://github.com/regen-network/regen-web/commit/02c8e05abfe2be6f63111cf4fb6008dfaf17aea0))
- APP-771 Minimal front-end updates to support organization database migrations ([#2728](https://github.com/regen-network/regen-web/issues/2728)) ([09b6fcc](https://github.com/regen-network/regen-web/commit/09b6fcc15057f4fc01f1773f9ebc7f4eeec27cb7))
- APP-822 hide org dashboard controls from user dashboard when user type is org ([#2780](https://github.com/regen-network/regen-web/issues/2780)) ([f1da510](https://github.com/regen-network/regen-web/commit/f1da510433af966b4d3c6bcf22e97c4da106b325))
- APP-823 incorrect amount of credits ([#2766](https://github.com/regen-network/regen-web/issues/2766)) ([1826e54](https://github.com/regen-network/regen-web/commit/1826e54b9b1373790b8750e331e04a6482730986))
- APP-824 show insufficient balance on org creation ([#2770](https://github.com/regen-network/regen-web/issues/2770)) ([e9b7328](https://github.com/regen-network/regen-web/commit/e9b732850869f39ca81f7b20c3bf055f60ec571e))
- APP-825 ui issues in create org flow ([#2777](https://github.com/regen-network/regen-web/issues/2777)) ([899bb4f](https://github.com/regen-network/regen-web/commit/899bb4fbc1880348042c39e1ae610dbe504af074))
- APP-826 error on credit batch page ([#2771](https://github.com/regen-network/regen-web/issues/2771)) ([41050a7](https://github.com/regen-network/regen-web/commit/41050a728e036b23cadcc8d1d557589635f1be92))
- APP-827 weird line in credit batch table ([#2776](https://github.com/regen-network/regen-web/issues/2776)) ([40182b5](https://github.com/regen-network/regen-web/commit/40182b58efe6034f1c223d7f1730d169ecce9ecb))
- APP-833 fix wallet connect ([#2779](https://github.com/regen-network/regen-web/issues/2779)) ([389eaff](https://github.com/regen-network/regen-web/commit/389eaffc7ab6ab9a5ccebcee5a2cfa1410e92dee))
- APP-834 hide "issued credit batches" on web2 user dashboard ([#2778](https://github.com/regen-network/regen-web/issues/2778)) ([f4bb1b7](https://github.com/regen-network/regen-web/commit/f4bb1b7a1acf824b572ee81f738d73ca6ddd7962))
- APP-839 nav bug when going to project edit ([#2783](https://github.com/regen-network/regen-web/issues/2783)) ([4126bbe](https://github.com/regen-network/regen-web/commit/4126bbee2262eba59b58ed47e97c48c74b339d07))
- APP-850 various issues with org creation/profile ([#2784](https://github.com/regen-network/regen-web/issues/2784)) ([ea98b35](https://github.com/regen-network/regen-web/commit/ea98b35efe666480b344c227a8d3d474974ffa2c))
- APP-860 opacity fix ([#2786](https://github.com/regen-network/regen-web/issues/2786)) ([fd8a54d](https://github.com/regen-network/regen-web/commit/fd8a54d63c11b213bfd88eba27f4cbfb878a4ef9))
- APP-865 fix send confirmation modal bug ([#2788](https://github.com/regen-network/regen-web/issues/2788)) ([98f56d3](https://github.com/regen-network/regen-web/commit/98f56d33835d0979d2545526336155a7aa51dc3a))
- APP-870 portfolio on org dashboard for web2 user ([#2794](https://github.com/regen-network/regen-web/issues/2794)) ([5233d1e](https://github.com/regen-network/regen-web/commit/5233d1ef9445f20d0d119a52f10be2906148a479))
- APP-871 overlay and text shadow in project dashboard banner ([#2798](https://github.com/regen-network/regen-web/issues/2798)) ([b4ca9ad](https://github.com/regen-network/regen-web/commit/b4ca9ad73f629bfd900d3aa031539b954d9f1c75))
- APP-872 migrating project from collaborators tab ([#2797](https://github.com/regen-network/regen-web/issues/2797)) ([dc6152f](https://github.com/regen-network/regen-web/commit/dc6152f5bb022880461bec9fbfb49841c58f5c1c))
- APP-877 project page without header ([#2796](https://github.com/regen-network/regen-web/issues/2796)) ([fd5819b](https://github.com/regen-network/regen-web/commit/fd5819b8edafd6ca578d75555e820a606f72d735))
- create org from dashboard with web2 user ([#2782](https://github.com/regen-network/regen-web/issues/2782)) ([a7299db](https://github.com/regen-network/regen-web/commit/a7299db1fdc5220a7d4dc9455c53bee1f5bd2e79))
- patch next version ([#2769](https://github.com/regen-network/regen-web/issues/2769)) ([725854f](https://github.com/regen-network/regen-web/commit/725854f356ac718dca1aad820ae73916639a5631))
- REGEN_WORKER_ADDRESS env ([fa1f4b4](https://github.com/regen-network/regen-web/commit/fa1f4b41dacc926c01dbba363867ef91d21da3d1))
- revert back to amino signing ([3ba09ac](https://github.com/regen-network/regen-web/commit/3ba09acae8e15faee119f3c2eece58bbf49c17a8))
- set resolveDenom to false in getAllBalancesQuery ([bf5b6a0](https://github.com/regen-network/regen-web/commit/bf5b6a0f0d5adb73442b62516634416eb1ce6b36))
- use sign mode direct ([debcd44](https://github.com/regen-network/regen-web/commit/debcd44529945fd8f7813381a126ddd08e45f01d))

### Features

- APP-671 individual project dashboard header ([#2699](https://github.com/regen-network/regen-web/issues/2699)) ([c7b76cc](https://github.com/regen-network/regen-web/commit/c7b76cc910ea754de863b65a10a826ff31899479))
- APP-674 project collaborators and org members tables ([#2701](https://github.com/regen-network/regen-web/issues/2701)) ([3f19451](https://github.com/regen-network/regen-web/commit/3f1945143ee19505a6ef36408dd0964f5ec7c6f3))
- APP-731 migrate projects from personal account ([#2698](https://github.com/regen-network/regen-web/issues/2698)) ([2f728d8](https://github.com/regen-network/regen-web/commit/2f728d8570b471b29080d096dab52950fbf7b6e0))
- APP-732 create org invite members ([#2722](https://github.com/regen-network/regen-web/issues/2722)) ([f3c5f47](https://github.com/regen-network/regen-web/commit/f3c5f47450b6723d313ca4dbec76f22559e71239))
- APP-740 Handle seller dashboard edge cases with Wallet Connect ([#2731](https://github.com/regen-network/regen-web/issues/2731)) ([0629a63](https://github.com/regen-network/regen-web/commit/0629a63dd350dc3b95d25d605fcafcd84e644452))
- APP-743 update hero section rendering to conditionally display icon image ([#2721](https://github.com/regen-network/regen-web/issues/2721)) ([8245e6d](https://github.com/regen-network/regen-web/commit/8245e6d434e73721be72cf23d735a5c8940fc31f))
- APP-750 rm double no credits in credit batches, add no credit c… ([#2706](https://github.com/regen-network/regen-web/issues/2706)) ([17a6a93](https://github.com/regen-network/regen-web/commit/17a6a934ab954396b15f55ca0ad5e6bd8b61b998))
- APP-752 text appears blank in dropdown menus ([#2723](https://github.com/regen-network/regen-web/issues/2723)) ([1b6cd8f](https://github.com/regen-network/regen-web/commit/1b6cd8f4132f0a27b1d68ab2105251dcc9fad0de))
- APP-760 hide photo download icon ([#2733](https://github.com/regen-network/regen-web/issues/2733)) ([0db18d1](https://github.com/regen-network/regen-web/commit/0db18d17f315e1a303e4719b6168596608beb336))
- APP-762 Upgrade user dropdown based on feedback ([#2735](https://github.com/regen-network/regen-web/issues/2735)) ([73e498a](https://github.com/regen-network/regen-web/commit/73e498a8cd2cb8c466bfc7b7f09f804fe0cd64e0))
- APP-763 Incorrectly showing credit classes on dashboard only if issuer ([#2726](https://github.com/regen-network/regen-web/issues/2726)) ([29782e6](https://github.com/regen-network/regen-web/commit/29782e6b95d9af01e34ee96055775e94eb460705))
- APP-766 change sell to sell orders in dashboard left nav ([#2734](https://github.com/regen-network/regen-web/issues/2734)) ([e28b79f](https://github.com/regen-network/regen-web/commit/e28b79f804e11b84dd36f2718f6b4bf118c76f93))
- APP-772 follow up comments for 674 ([#2720](https://github.com/regen-network/regen-web/issues/2720)) ([70acca6](https://github.com/regen-network/regen-web/commit/70acca6a5bc2af445cbc27dc8acf51be569a8b87))
- APP-776 Create new organization - 1. Organization profile ([#2737](https://github.com/regen-network/regen-web/issues/2737)) ([e5174e5](https://github.com/regen-network/regen-web/commit/e5174e5ccecf3828ce83d1306eb8048522169fb6))
- APP-777 Create new organization - 2. migrate projects (part 1) ([#2745](https://github.com/regen-network/regen-web/issues/2745)) ([b393dbe](https://github.com/regen-network/regen-web/commit/b393dbeec94df6d8ef7392291da81538fd746aaa))
- APP-777 create organization - 2 migrate projects ([#2748](https://github.com/regen-network/regen-web/issues/2748)) ([b51b9ee](https://github.com/regen-network/regen-web/commit/b51b9eecfa4db924c0cd1704a10c914882c13d1e))
- APP-777 create organization 2 migrate projects (part 2) ([#2746](https://github.com/regen-network/regen-web/issues/2746)) ([5532404](https://github.com/regen-network/regen-web/commit/55324044505271cb13c2d48bbbfba11f17b4647b))
- APP-778 create new organization 3 personal info ([#2747](https://github.com/regen-network/regen-web/issues/2747)) ([6afbd64](https://github.com/regen-network/regen-web/commit/6afbd64c63dbd64b3c196617f585bd8384811e8d))
- APP-779 Create new organization 4. invite members ([#2741](https://github.com/regen-network/regen-web/issues/2741)) ([fe4f645](https://github.com/regen-network/regen-web/commit/fe4f645ac6a7b165469d5b663492a9b6d5811d46))
- APP-789 organization dashboard context switcher ([#2751](https://github.com/regen-network/regen-web/issues/2751)) ([e991014](https://github.com/regen-network/regen-web/commit/e991014eb924f0b443db8761e48248a407b7dd72))
- APP-790 dashboard projects ([#2760](https://github.com/regen-network/regen-web/issues/2760)) ([9e43591](https://github.com/regen-network/regen-web/commit/9e43591e9c94372fb0dd80fb87b63cee8beb8478))
- APP-792 member on boarding from email notification link ([#2768](https://github.com/regen-network/regen-web/issues/2768)) ([cdb4df7](https://github.com/regen-network/regen-web/commit/cdb4df7f7a83f859b1eb22b7d1635bcf558253e8))
- APP-793 project creation from org ([#2765](https://github.com/regen-network/regen-web/issues/2765)) ([c3d981e](https://github.com/regen-network/regen-web/commit/c3d981ef556c9f7777ee79a2d3cb85c84792bbe0))
- APP-794 organization members ([#2767](https://github.com/regen-network/regen-web/issues/2767)) ([775ab6b](https://github.com/regen-network/regen-web/commit/775ab6b32a75bada2dc6fb3db9df8f48c3f89a30))
- APP-795 organization profile page ([#2756](https://github.com/regen-network/regen-web/issues/2756)) ([07aa585](https://github.com/regen-network/regen-web/commit/07aa5856e668ddda309e75d81e3d6c06ae342d3b))
- APP-816 project page multi user admin ([#2763](https://github.com/regen-network/regen-web/issues/2763)) ([78ba76d](https://github.com/regen-network/regen-web/commit/78ba76db757d85d24309f722022c3cae240df65a))
- APP-818 empty user profile if transferred to org ([#2758](https://github.com/regen-network/regen-web/issues/2758)) ([f1793dc](https://github.com/regen-network/regen-web/commit/f1793dca79083fdb99637cef790dcf50a4021075))
- APP-819 update organization profile step to handle default image values ([#2754](https://github.com/regen-network/regen-web/issues/2754)) ([0d51c0b](https://github.com/regen-network/regen-web/commit/0d51c0b77f22d262c5a3c61fc0da95f5323ac066))
- APP-821 stripe account set up from org dashboard ([#2775](https://github.com/regen-network/regen-web/issues/2775)) ([0fd68ae](https://github.com/regen-network/regen-web/commit/0fd68ae01fb8baffbca8d3ba93b768c3401fd5f1))
- APP-831 add create org to dashboard dropdown ([#2773](https://github.com/regen-network/regen-web/issues/2773)) ([5f5ad24](https://github.com/regen-network/regen-web/commit/5f5ad243f12cc76d79fe0b5df3ec7b7057a1cffb))
- APP-836 ledger v7 upgrade ([#2772](https://github.com/regen-network/regen-web/issues/2772)) ([9409c37](https://github.com/regen-network/regen-web/commit/9409c370ff1da44a62c27e243667cdad60ca6c12))
- APP-849 underline in user menu ([#2785](https://github.com/regen-network/regen-web/issues/2785)) ([b5bc53d](https://github.com/regen-network/regen-web/commit/b5bc53d27730b6cdc4f2f53009af8785dbde9bd8))
- APP-852 data events indexed ([#2791](https://github.com/regen-network/regen-web/issues/2791)) ([8532d3d](https://github.com/regen-network/regen-web/commit/8532d3ddaf7017ecfdda7519dcd67a7a9fa2c0c8))
- APP-854 add select field for org/user for signing data post ([#2790](https://github.com/regen-network/regen-web/issues/2790)) ([68d8db0](https://github.com/regen-network/regen-web/commit/68d8db068dc3fa17b5fee07b4818ce76e38d59c5))
- APP-857 loading fix ([#2787](https://github.com/regen-network/regen-web/issues/2787)) ([c64fea4](https://github.com/regen-network/regen-web/commit/c64fea43701ee5284394ae919deca1784f9d1ab4))
- APP-866 stay on same page when switching dashboards ([#2789](https://github.com/regen-network/regen-web/issues/2789)) ([e164987](https://github.com/regen-network/regen-web/commit/e16498762eb6bb2e871f0e0eca80afe123b2823c))
- next migration initial phase ([#2749](https://github.com/regen-network/regen-web/issues/2749)) ([6381720](https://github.com/regen-network/regen-web/commit/63817205038fda1af62e3bdbc445998e65125424))

## [2.11.1](https://github.com/regen-network/regen-web/compare/v2.11.0...v2.11.1) (2025-08-06)

### Bug Fixes

- query for retirements by tx hash ([bf98e79](https://github.com/regen-network/regen-web/commit/bf98e796e713bc9f4895ac41c25a41b6d220c389))
- ts error ([ca5a158](https://github.com/regen-network/regen-web/commit/ca5a1584f7b16abcd7806dbe1bddf61d2587237d))

# [2.11.0](https://github.com/regen-network/regen-web/compare/v2.10.1...v2.11.0) (2025-08-04)

### Bug Fixes

- APP-708 get compliance credits from shared sanity projects ([#2679](https://github.com/regen-network/regen-web/issues/2679)) ([6812c16](https://github.com/regen-network/regen-web/commit/6812c16f48e4ec0de25b9d724c796f3012346413))

### Features

- APP-673 add member card UI ([#2693](https://github.com/regen-network/regen-web/issues/2693)) ([ae97761](https://github.com/regen-network/regen-web/commit/ae97761aa0c3ea0b4667809394b451f6db07af06))
- APP-706 Allow account with Stripe integration to create USD sell orders ([#2676](https://github.com/regen-network/regen-web/issues/2676)) ([72a2c97](https://github.com/regen-network/regen-web/commit/72a2c97420ba56bc8676c29cb5abfff503aa11cc))

## [2.10.1](https://github.com/regen-network/regen-web/compare/v2.10.0...v2.10.1) (2025-07-29)

### Bug Fixes

- resolve failing tests in ChooseCreditsForm ([#2691](https://github.com/regen-network/regen-web/issues/2691)) ([fe47f20](https://github.com/regen-network/regen-web/commit/fe47f2095d1c3f3b025c88f3e677accf976ac6d6))
- show orders on dashboard ([602aca3](https://github.com/regen-network/regen-web/commit/602aca3375d23af7edd1fd9655fdc29004df133f))
- user balanace query ([47038cc](https://github.com/regen-network/regen-web/commit/47038cc6db3523fa2c10aafc70124146287b57f7))

# [2.10.0](https://github.com/regen-network/regen-web/compare/v2.9.5...v2.10.0) (2025-07-22)

### Bug Fixes

- APP-721 disable create sell order button if no tradable credits available ([#2677](https://github.com/regen-network/regen-web/issues/2677)) ([375c628](https://github.com/regen-network/regen-web/commit/375c628848aa02b8c4bf0eb2d3c9f604658a6a03))
- APP-728 reversed tooltips on terrasos projects ([#2681](https://github.com/regen-network/regen-web/issues/2681)) ([8f5246a](https://github.com/regen-network/regen-web/commit/8f5246ae3bfcb8dff873f9a4a3923d4e210b79a3))
- error msg checks when connecting a wallet to an existing account ([#2685](https://github.com/regen-network/regen-web/issues/2685)) ([4f9e36c](https://github.com/regen-network/regen-web/commit/4f9e36cc56f6126d7d4eeedf090c9aa657a95a07))

### Features

- APP-578 upgrade @regen-network/api and switch to data v2 ([#2660](https://github.com/regen-network/regen-web/issues/2660)) ([a9655f7](https://github.com/regen-network/regen-web/commit/a9655f70455ef8d9236133bf6217566eab2a7115))
- APP-668 Dashboard left navigation [UI only] ([#2657](https://github.com/regen-network/regen-web/issues/2657)) ([7a0844e](https://github.com/regen-network/regen-web/commit/7a0844ebac4370fec43b902eddb171b8b448d57b))
- APP-669 user menu dropdown ([#2658](https://github.com/regen-network/regen-web/issues/2658)) ([e055056](https://github.com/regen-network/regen-web/commit/e05505644c43b20dd16e0cb9af2fe717efead2dd))
- APP-670 integrate new user personal dashboard ([#2674](https://github.com/regen-network/regen-web/issues/2674)) ([86fbc7e](https://github.com/regen-network/regen-web/commit/86fbc7e41590268972c961dfc7599ad910fc55f7))
- APP-672 update personal profile page ([#2666](https://github.com/regen-network/regen-web/issues/2666)) ([3fdd8f9](https://github.com/regen-network/regen-web/commit/3fdd8f9613152179d04a883cc969a923a3408de1))
- APP-686 seller dashboard page ([#2663](https://github.com/regen-network/regen-web/issues/2663)) ([90173ca](https://github.com/regen-network/regen-web/commit/90173ca599985875802eb2eb43f0e87f960248ca))
- APP-696 display Seller stripe account setup when applicable ([#2664](https://github.com/regen-network/regen-web/issues/2664)) ([fa6e212](https://github.com/regen-network/regen-web/commit/fa6e212ce3d38063742e89b1028ca81e286809e2))

## [2.9.5](https://github.com/regen-network/regen-web/compare/v2.9.4...v2.9.5) (2025-07-09)

**Note:** Version bump only for package regen-web

## [2.9.4](https://github.com/regen-network/regen-web/compare/v2.9.3...v2.9.4) (2025-07-02)

### Bug Fixes

- update labels and tooltip texts in ProjectBatchTotals component; adjust amounts ([87ff7d8](https://github.com/regen-network/regen-web/commit/87ff7d83f995ffe1ab303b22d6a36d9f21474aa4))
- update tooltip text ([f702292](https://github.com/regen-network/regen-web/commit/f7022924862e101a5ac02248b42938692396d3b0))

## [2.9.3](https://github.com/regen-network/regen-web/compare/v2.9.2...v2.9.3) (2025-06-12)

### Bug Fixes

- update \_redirects ([fa09468](https://github.com/regen-network/regen-web/commit/fa094684b5256b71ac139e9476f2c4320c4b8d5c))

## [2.9.2](https://github.com/regen-network/regen-web/compare/v2.9.1...v2.9.2) (2025-06-05)

### Bug Fixes

- isLoading on ProjectEdit ([e64e6ca](https://github.com/regen-network/regen-web/commit/e64e6caee228789ea1cb1bc681ba55c97e759ad4))

## [2.9.1](https://github.com/regen-network/regen-web/compare/v2.9.0...v2.9.1) (2025-06-04)

### Bug Fixes

- estimated issuance formatting ([e648286](https://github.com/regen-network/regen-web/commit/e648286caf63e973a6d74046c643d10409fabfca))

# [2.9.0](https://github.com/regen-network/regen-web/compare/v2.8.1...v2.9.0) (2025-05-19)

### Bug Fixes

- AP-617 network errors handling ([#2630](https://github.com/regen-network/regen-web/issues/2630)) ([7ad3837](https://github.com/regen-network/regen-web/commit/7ad383741e3be73af932e311d859b54d429373f6))
- APP-540 add support for commas in editable input ([#2598](https://github.com/regen-network/regen-web/issues/2598)) ([232e4cc](https://github.com/regen-network/regen-web/commit/232e4cc4376e0bd5409dfa885240e2728624d4a6))
- APP-582 User dropdown and "my orders" using Wallet Connect ([#2610](https://github.com/regen-network/regen-web/issues/2610)) ([a0c760f](https://github.com/regen-network/regen-web/commit/a0c760f9f256ad72d6c7016fb660976202d73710))
- APP-585 one time password input ([#2624](https://github.com/regen-network/regen-web/issues/2624)) ([f7e9d44](https://github.com/regen-network/regen-web/commit/f7e9d441a868f4f5aabb092fcb669229bb50e2e3))
- APP-588 layout alignment improvements ([#2627](https://github.com/regen-network/regen-web/issues/2627)) ([02690d3](https://github.com/regen-network/regen-web/commit/02690d3f2a2bb7cf33d53de9150ff7af5eb670f3))
- APP-594 clear localStorage items related to buy credits on logout ([#2615](https://github.com/regen-network/regen-web/issues/2615)) ([25ae3e0](https://github.com/regen-network/regen-web/commit/25ae3e04ea0872ff1bd9e43ea02b418d85173f87))
- APP-598 filters 'apply' and 'close' buttons position on mobile ([#2622](https://github.com/regen-network/regen-web/issues/2622)) ([a34b833](https://github.com/regen-network/regen-web/commit/a34b8338ed9a529821cd2b04e69174b10bd1f4e1))
- APP-609 dashboard tab icons not visible ([#2634](https://github.com/regen-network/regen-web/issues/2634)) ([d8520d4](https://github.com/regen-network/regen-web/commit/d8520d4d69f893ecf76c80c14436a3c3147b4fd5))
- APP-618 encode name parameter in certificate navigation URLs ([#2631](https://github.com/regen-network/regen-web/issues/2631)) ([4750d67](https://github.com/regen-network/regen-web/commit/4750d67aee5dd8ce82987c7dbca5cf9573738f6b))
- APP-621 update UserMenuItem user box avatar style ([#2635](https://github.com/regen-network/regen-web/issues/2635)) ([84b9cc7](https://github.com/regen-network/regen-web/commit/84b9cc743e6e6a2b8fbe42005f516503cfc933a8))
- APP-624 use getHashUrl for blockchain record link ([#2626](https://github.com/regen-network/regen-web/issues/2626)) ([59347c2](https://github.com/regen-network/regen-web/commit/59347c25d3a4188477ffee23273d2fe34c339322))
- APP-633 credit batch creation amounts shift ([#2641](https://github.com/regen-network/regen-web/issues/2641)) ([e271d88](https://github.com/regen-network/regen-web/commit/e271d88a15adbdf0eacd8f351175512d702334c2))
- APP-634 hide prefinance projects from menu if none ([#2643](https://github.com/regen-network/regen-web/issues/2643)) ([10f66db](https://github.com/regen-network/regen-web/commit/10f66db518d6ad59c40c603b84ec5dece00c6760))
- APP-641 make orders page only accessible when logged in or connected to keplr ([#2648](https://github.com/regen-network/regen-web/issues/2648)) ([b3c77d9](https://github.com/regen-network/regen-web/commit/b3c77d9652584bc85a59a233ee77bb4dd21697e7))
- APP-644 credit class page UI issues ([#2647](https://github.com/regen-network/regen-web/issues/2647)) ([93b785e](https://github.com/regen-network/regen-web/commit/93b785e795d188bdb59518001b2a704f157e5c2a))
- APP-648 purchase button multiple submissions ([#2651](https://github.com/regen-network/regen-web/issues/2651)) ([b19a637](https://github.com/regen-network/regen-web/commit/b19a637c9fc6c72c739964dec34533b8b158d65d))
- APP-682 update PrivateBadge positioning in PostCard component ([#2656](https://github.com/regen-network/regen-web/issues/2656)) ([cb268e0](https://github.com/regen-network/regen-web/commit/cb268e0881a022308bdf0147d8b2bdff42be1699))
- WWW-9 use NextLink where MUI Link and <a> tags are used ([#2645](https://github.com/regen-network/regen-web/issues/2645)) ([1495f3b](https://github.com/regen-network/regen-web/commit/1495f3b13ca56551304afc775b61fc9a2f022bbc))

### Features

- APP-578 regen api upgrade ([#2638](https://github.com/regen-network/regen-web/issues/2638)) ([d3299e1](https://github.com/regen-network/regen-web/commit/d3299e1afd350e8e8ae6af52dd9b9f7b20f07f0a))
- APP-579 add new buy events ([#2629](https://github.com/regen-network/regen-web/issues/2629)) ([5af4d13](https://github.com/regen-network/regen-web/commit/5af4d13adbcf50a2039aff53d4281796fb1a5484))
- APP-587 "looking for over the counter sales" card on buy choose credits page ([#2632](https://github.com/regen-network/regen-web/issues/2632)) ([fda064a](https://github.com/regen-network/regen-web/commit/fda064a5330712dcc986b4ed283a85119f9cd6ad))
- APP-610 move checking email to payment info step ([#2646](https://github.com/regen-network/regen-web/issues/2646)) ([a3d19f9](https://github.com/regen-network/regen-web/commit/a3d19f9871b64c77fe2885ee9d61dcaae00ef42c))
- APP-611 standardise number formats ([#2652](https://github.com/regen-network/regen-web/issues/2652)) ([d93e468](https://github.com/regen-network/regen-web/commit/d93e468ef3311ea81a0cd0ccee7b93301e65392b))
- APP-626 retirement certificate wording update ([#2636](https://github.com/regen-network/regen-web/issues/2636)) ([76df5da](https://github.com/regen-network/regen-web/commit/76df5dafb017c152842f3e9c779a84e90d2fec2a))
- APP-627 order email confirmation for retiring crypto + pass metadata to… ([#2637](https://github.com/regen-network/regen-web/issues/2637)) ([8f11514](https://github.com/regen-network/regen-web/commit/8f1151445d83bc36a32bde7c881aa341b51ef3d2))
- APP-631 more projects by admin ([#2642](https://github.com/regen-network/regen-web/issues/2642)) ([c3b75f5](https://github.com/regen-network/regen-web/commit/c3b75f54750e5b53917c8821c0db5f836829a631))
- APP-635 remove decimals from credits amounts ([#2644](https://github.com/regen-network/regen-web/issues/2644)) ([06d4f59](https://github.com/regen-network/regen-web/commit/06d4f59d141ec09fc0a0d302bb9e011388580b2a))
- APP-636 add seller dashboard for on boarding/viewing stripe connected accounts ([#2649](https://github.com/regen-network/regen-web/issues/2649)) ([49f9aba](https://github.com/regen-network/regen-web/commit/49f9aba73cbf4c67aa882004cdfd9098985b42f6))
- APP-659 Add "for sale" to the project page credits and change "credits available" to "credits for sale" on project card ([#2653](https://github.com/regen-network/regen-web/issues/2653)) ([8535be6](https://github.com/regen-network/regen-web/commit/8535be61cfb43c72a0200242c514c4e065bbc5fd))

## [2.8.1](https://github.com/regen-network/regen-web/compare/v2.8.0...v2.8.1) (2025-02-27)

### Bug Fixes

- query usdPrice so getCardSellOrders does not return empty array ([5d949fd](https://github.com/regen-network/regen-web/commit/5d949fd9b8b1f73584f3dbc3450949aeac32465c))
- use location search params when navigate to different pages ([02a7a10](https://github.com/regen-network/regen-web/commit/02a7a10eaf689865695ba658f2aaf365f2524b27))

# [2.8.0](https://github.com/regen-network/regen-web/compare/v2.7.5...v2.8.0) (2025-02-26)

### Bug Fixes

- adjust projectNotFound ([#2534](https://github.com/regen-network/regen-web/issues/2534)) ([4ed6830](https://github.com/regen-network/regen-web/commit/4ed6830a068c4502e8b02d4d6594914cb22be0c3))
- adjust spacing on project page ([#2560](https://github.com/regen-network/regen-web/issues/2560)) ([aa05ad6](https://github.com/regen-network/regen-web/commit/aa05ad65d9e7525db5b58a32e08ca176f314a2f9))
- APP-309 batch denom name in getCancelCardItems function ([#2489](https://github.com/regen-network/regen-web/issues/2489)) ([1f30605](https://github.com/regen-network/regen-web/commit/1f306059c5f5a0b3229ddf1f9464a0a938f19e53))
- APP-353 stakeholders style ([#2570](https://github.com/regen-network/regen-web/issues/2570)) ([8608078](https://github.com/regen-network/regen-web/commit/860807854311c261c767fe9235e027a8fb58974e))
- APP-383 align create project button ([#2568](https://github.com/regen-network/regen-web/issues/2568)) ([d0457d3](https://github.com/regen-network/regen-web/commit/d0457d308998f9192be1e5acb866f08c53e4193a))
- APP-394 disable the cursor pointer on hover steps ([#2538](https://github.com/regen-network/regen-web/issues/2538)) ([44eb460](https://github.com/regen-network/regen-web/commit/44eb460ca62e9aff7a3c27a54b2759eb70eec51f))
- APP-404 update field and trigger validation instead of using onChange ([#2514](https://github.com/regen-network/regen-web/issues/2514)) ([e06bd1e](https://github.com/regen-network/regen-web/commit/e06bd1e6b6d0d30946458d5091d3d9913500ed59))
- APP-406 email always required when buying with credit card ([#2580](https://github.com/regen-network/regen-web/issues/2580)) ([b31bd3d](https://github.com/regen-network/regen-web/commit/b31bd3ddaed7fbdd3130a1bbaa79251a10939499))
- APP-409 set retiring to true when payment is card ([#2545](https://github.com/regen-network/regen-web/issues/2545)) ([3c44ecd](https://github.com/regen-network/regen-web/commit/3c44ecd939ab889b19a200a117f256d8d13d8c84))
- APP-410 save buy flow on last user interaction ([#2574](https://github.com/regen-network/regen-web/issues/2574)) ([6cccc6e](https://github.com/regen-network/regen-web/commit/6cccc6ef9d46b164d84ea472521e29d143d6cdf9))
- APP-411 use errors to set Next button state ([#2511](https://github.com/regen-network/regen-web/issues/2511)) ([e8abe0b](https://github.com/regen-network/regen-web/commit/e8abe0b38317de5576153abea89940a03ca3067a))
- APP-413 Show project admin from offchain data on project page ([#2584](https://github.com/regen-network/regen-web/issues/2584)) ([94400c0](https://github.com/regen-network/regen-web/commit/94400c0046b8c7d799d9c79bbc14c62e5589c4b2))
- APP-434 include offchain projects to more projects section for terrasos ([#2526](https://github.com/regen-network/regen-web/issues/2526)) ([a2e84ae](https://github.com/regen-network/regen-web/commit/a2e84aed17faf20aa5ee5cdcebeb4eff3a19a045))
- APP-438 change wording buy fiat flow ([#2579](https://github.com/regen-network/regen-web/issues/2579)) ([d765528](https://github.com/regen-network/regen-web/commit/d765528e91ec73b435e114ddcf9b0e33ac472fba))
- APP-447 remove dropdown when only one crypto currency available ([#2593](https://github.com/regen-network/regen-web/issues/2593)) ([8c5378b](https://github.com/regen-network/regen-web/commit/8c5378b26da089520317e7e1749ea0b2ecf61525))
- APP-450 handle undefined errors in buy page when seller is logged in ([#2536](https://github.com/regen-network/regen-web/issues/2536)) ([0854102](https://github.com/regen-network/regen-web/commit/08541023c0dac90b2633b1f0f3d037a8a2ae8901))
- APP-459 open data post on terrasos in new tab ([#2540](https://github.com/regen-network/regen-web/issues/2540)) ([b29f85f](https://github.com/regen-network/regen-web/commit/b29f85fc32d86ae4336814db11573494a48efc32))
- APP-472 remove agreeerpa checkbox error ([#2594](https://github.com/regen-network/regen-web/issues/2594)) ([ecbf0fb](https://github.com/regen-network/regen-web/commit/ecbf0fbb1c09ac3ae87a7f527759119cd2a797af))
- APP-473 all projects grid items spacing with filters ([#2546](https://github.com/regen-network/regen-web/issues/2546)) ([e2cecf7](https://github.com/regen-network/regen-web/commit/e2cecf7f6e9e04a77ced3bec01b3be5a33b9c775))
- APP-474 tebu factors UI ([#2548](https://github.com/regen-network/regen-web/issues/2548)) ([150bd0f](https://github.com/regen-network/regen-web/commit/150bd0ff7b4a514d78e5b6a6f41c715e39b5d527))
- APP-477 various Terrasos design tweaks ([#2551](https://github.com/regen-network/regen-web/issues/2551)) ([772f925](https://github.com/regen-network/regen-web/commit/772f925e92e2fc2a97648b945fce89b6b51ebc67))
- APP-478 remove color override for credibility cards on terrasos ([#2547](https://github.com/regen-network/regen-web/issues/2547)) ([bf002dc](https://github.com/regen-network/regen-web/commit/bf002dc2e3b7b435a522e51b8a1c2dbc165e6edf))
- APP-481 keep origin language for external links ([#2549](https://github.com/regen-network/regen-web/issues/2549)) ([fce4585](https://github.com/regen-network/regen-web/commit/fce4585dfc14f887d1395530801522b334165b49))
- APP-482 hide filters with no projects at all ([#2550](https://github.com/regen-network/regen-web/issues/2550)) ([83be5d3](https://github.com/regen-network/regen-web/commit/83be5d3afb9b9a149f733f9eced7974628f4b8a4))
- APP-486 handle social and cultural card ([#2554](https://github.com/regen-network/regen-web/issues/2554)) ([6b15a05](https://github.com/regen-network/regen-web/commit/6b15a05d259cc49624b20b9e492567117aed6f03))
- APP-487 sanity localized data fallback ([#2552](https://github.com/regen-network/regen-web/issues/2552)) ([15d90c3](https://github.com/regen-network/regen-web/commit/15d90c3316756481edc331f8bd5c0be02fe721af))
- APP-491 empty choose credits form appears for ms ([#2591](https://github.com/regen-network/regen-web/issues/2591)) ([f966436](https://github.com/regen-network/regen-web/commit/f9664363cbc32de56f153258d3cecd0539789737))
- APP-493 white box at the bottom of the projects page ([#2559](https://github.com/regen-network/regen-web/issues/2559)) ([abfaa46](https://github.com/regen-network/regen-web/commit/abfaa4614239a85dc41adbb5fbc73d5a07d91e4c))
- APP-494 tebu factors card grid display ([#2557](https://github.com/regen-network/regen-web/issues/2557)) ([4373e31](https://github.com/regen-network/regen-web/commit/4373e31af8f06b0d586e6405603468cc13308ab3))
- APP-497 project filters overflow ([#2562](https://github.com/regen-network/regen-web/issues/2562)) ([a1ad892](https://github.com/regen-network/regen-web/commit/a1ad8929b39f741b6c1c937a6ac7c2997c712e15))
- APP-502 tebu factors small UI issues ([#2563](https://github.com/regen-network/regen-web/issues/2563)) ([f97c1c7](https://github.com/regen-network/regen-web/commit/f97c1c73679ef8ba0dd9aacc4ff687008cdcf0af))
- APP-506 update play/pause button color ([#2564](https://github.com/regen-network/regen-web/issues/2564)) ([dacdc85](https://github.com/regen-network/regen-web/commit/dacdc857b37fbec3a7b14aeefb67b9dfd59785d5))
- APP-528 registered credits in compliance credits tab ([#2569](https://github.com/regen-network/regen-web/issues/2569)) ([49c42cd](https://github.com/regen-network/regen-web/commit/49c42cdd53454a62eec6b583134847ceca2a90f2))
- APP-530 spacing in Project top section ([#2582](https://github.com/regen-network/regen-web/issues/2582)) ([28eb55b](https://github.com/regen-network/regen-web/commit/28eb55bf2cf9ccd2b2cc53219330b3b8bb3723e6))
- APP-531 create batch form button label missing and other bugs ([#2583](https://github.com/regen-network/regen-web/issues/2583)) ([f1394ca](https://github.com/regen-network/regen-web/commit/f1394ca141e6b601a468ef072b40799b9f7cd119))
- APP-533 credit class type and methodology layout ([#2589](https://github.com/regen-network/regen-web/issues/2589)) ([ea9cf7c](https://github.com/regen-network/regen-web/commit/ea9cf7c0fd2a13aeeab9562320a5cdd727deb055))
- APP-536 show regen address instead of account id in user profile ([#2585](https://github.com/regen-network/regen-web/issues/2585)) ([c40755e](https://github.com/regen-network/regen-web/commit/c40755eccab79fd26b16f58d80f3121040f358ef))
- APP-547 UI issues on projects page ([#2600](https://github.com/regen-network/regen-web/issues/2600)) ([b14c91b](https://github.com/regen-network/regen-web/commit/b14c91be5abe98892a8df5f92ae480e7146cc559))
- APP-556 orders UI ([#2597](https://github.com/regen-network/regen-web/issues/2597)) ([277b269](https://github.com/regen-network/regen-web/commit/277b269eaadd4e9c88777645275fdaa90235b50c))
- APP-571 disable credit card option when available fiat credits are below $0.5 ([#2592](https://github.com/regen-network/regen-web/issues/2592)) ([5d5d78d](https://github.com/regen-network/regen-web/commit/5d5d78d6ed5c4949a61d7ba0d2122c6d35a0d69c))
- APP-581 scroll to top of page on next ([#2607](https://github.com/regen-network/regen-web/issues/2607)) ([6d81b07](https://github.com/regen-network/regen-web/commit/6d81b07460886dfe7700f3bfb98883e77bfb4012))
- APP-584 adjust margin for ProfileHeader avatar ([#2617](https://github.com/regen-network/regen-web/issues/2617)) ([afa9589](https://github.com/regen-network/regen-web/commit/afa9589b580c9b66a3dd6089aaf7f80135952dbb))
- APP-590 name displayed as object edit profile ([#2609](https://github.com/regen-network/regen-web/issues/2609)) ([e7ea96b](https://github.com/regen-network/regen-web/commit/e7ea96bfb19707d29f7ce04f64c016851f48151e))
- APP-591 back arrow button on choose credits form ([#2616](https://github.com/regen-network/regen-web/issues/2616)) ([5b4d93a](https://github.com/regen-network/regen-web/commit/5b4d93ae40ad4fe8ae4085d6e2272076b227ad38))
- APP-595 invalidate payment methods query on login/logout ([#2605](https://github.com/regen-network/regen-web/issues/2605)) ([cb50881](https://github.com/regen-network/regen-web/commit/cb50881a1f25ce8d0f8bc9948eaa2cf8795918bf))
- APP-596 reload my orders after purchase ([#2614](https://github.com/regen-network/regen-web/issues/2614)) ([2b42c67](https://github.com/regen-network/regen-web/commit/2b42c67bb39cde03b143a8cbd41d9fc98b014430))
- APP-597 APP-602 reload credits after buying credits ([#2606](https://github.com/regen-network/regen-web/issues/2606)) ([04390ce](https://github.com/regen-network/regen-web/commit/04390ce48007a5b92453832720e16cf5fba47fb9))
- APP-612 improve credits calculation and currency formatting precision ([#2611](https://github.com/regen-network/regen-web/issues/2611)) ([353dee6](https://github.com/regen-network/regen-web/commit/353dee6519fed2e5a7a4d7f40a8a688a3e72b7ca))
- APP-616 refresh profile after processing so it doesn't reload the whole page ([#2618](https://github.com/regen-network/regen-web/issues/2618)) ([33cb0d4](https://github.com/regen-network/regen-web/commit/33cb0d4e10cfcc0a08b33a37835e91a368fd461f))
- compliance tooltip on project card ([#2541](https://github.com/regen-network/regen-web/issues/2541)) ([f3388e8](https://github.com/regen-network/regen-web/commit/f3388e8fa1130b6923f20d2e2e18444cca14b506))
- get sanity project using slug if any in useGetProject ([#2619](https://github.com/regen-network/regen-web/issues/2619)) ([ab6ef15](https://github.com/regen-network/regen-web/commit/ab6ef156d5d3571ebee71d367d228a3d667d7063))
- handle custom description for terrasos credibility card section ([#2555](https://github.com/regen-network/regen-web/issues/2555)) ([efa3d8f](https://github.com/regen-network/regen-web/commit/efa3d8fa462a591919657c21ba34ba996d7bf470))
- hide program on terrasos in project card ([#2561](https://github.com/regen-network/regen-web/issues/2561)) ([b0181e7](https://github.com/regen-network/regen-web/commit/b0181e748d9f07a66f8389d40fe378039a6de049))
- improve MetaDetail layout ([#2558](https://github.com/regen-network/regen-web/issues/2558)) ([67da47f](https://github.com/regen-network/regen-web/commit/67da47ff401ab21cb3927c9298e7261521d600b9))
- improve tooltip click zone on tebu factors ([#2556](https://github.com/regen-network/regen-web/issues/2556)) ([acba7a0](https://github.com/regen-network/regen-web/commit/acba7a06562c2da3490162463bdc8f8ffa618432))
- make provider import dynamic ([#2492](https://github.com/regen-network/regen-web/issues/2492)) ([d016f29](https://github.com/regen-network/regen-web/commit/d016f292e058c61b73f9947c80f7fb8184c79a8c))
- navigate to slug based project url on buy page ([#2507](https://github.com/regen-network/regen-web/issues/2507)) ([55c9689](https://github.com/regen-network/regen-web/commit/55c968926352ae85b7afeacea82b0890b3d8b8c5))
- Prevent rendering LedgerProvider until wallet is loaded ([fca9f05](https://github.com/regen-network/regen-web/commit/fca9f0521d2ef03cc78a36603bb2f06d09d93159))
- remove duplicate compliance info ([#2571](https://github.com/regen-network/regen-web/issues/2571)) ([b2c761a](https://github.com/regen-network/regen-web/commit/b2c761a3832078de7aabdbb7178c3f70e264f571))
- terrasos additional info ([#2543](https://github.com/regen-network/regen-web/issues/2543)) ([db1d003](https://github.com/regen-network/regen-web/commit/db1d00334f92ccf44c3a4d91dbc07dcebdc56240))
- Terrasos region filter translations ([#2567](https://github.com/regen-network/regen-web/issues/2567)) ([de77bea](https://github.com/regen-network/regen-web/commit/de77beaa10b5ccde3171c3b320a069f5796664a5))
- WWW-6 update newsletter subscription url ([#2502](https://github.com/regen-network/regen-web/issues/2502)) ([c4a9ae3](https://github.com/regen-network/regen-web/commit/c4a9ae3b46550c7ccd401ec3c185433d613d78ed))

### Features

- add new project stakeholders ([#2524](https://github.com/regen-network/regen-web/issues/2524)) ([bb17810](https://github.com/regen-network/regen-web/commit/bb178105f13fcc6f6325342a7af56a1de342ecf4))
- add tebu and hectares tag ([#2520](https://github.com/regen-network/regen-web/issues/2520)) ([3f61f7c](https://github.com/regen-network/regen-web/commit/3f61f7c025750f6a0ff1031c1ada252d3ed49f97))
- add Terrasos Header ([#2508](https://github.com/regen-network/regen-web/issues/2508)) ([089a1e0](https://github.com/regen-network/regen-web/commit/089a1e0efdd298c876a389e2e785f1cb6d758293))
- APP-163 custodial wallet design implementation ([#2470](https://github.com/regen-network/regen-web/issues/2470)) ([0502b30](https://github.com/regen-network/regen-web/commit/0502b306deff636c49237d70e0d5059499d67619))
- APP-204 buy credits ([#2477](https://github.com/regen-network/regen-web/issues/2477)) ([9a5fb65](https://github.com/regen-network/regen-web/commit/9a5fb654e27cea626f338b16e536b5542068d321))
- APP-222 web3 confirmation email ([#2590](https://github.com/regen-network/regen-web/issues/2590)) ([04307c0](https://github.com/regen-network/regen-web/commit/04307c080fa21eba8a394ab85a54d3b19ae33c03))
- APP-267 accounts orders page ([#2483](https://github.com/regen-network/regen-web/issues/2483)) ([4a295a8](https://github.com/regen-network/regen-web/commit/4a295a88a3286920c5d1578a6ecce8332668ce1c))
- APP-269 update user menu and profile edit sidebar with orders ([#2486](https://github.com/regen-network/regen-web/issues/2486)) ([7984e39](https://github.com/regen-network/regen-web/commit/7984e399913ee12452e7e94275dabf40fa3e73d4))
- APP-305 update projects page color ([#2504](https://github.com/regen-network/regen-web/issues/2504)) ([d6bdecb](https://github.com/regen-network/regen-web/commit/d6bdecbcf6e9b6103d406aedd455782596620f7d))
- APP-321 APP-389 add language switcher ([#2515](https://github.com/regen-network/regen-web/issues/2515)) ([abb031e](https://github.com/regen-network/regen-web/commit/abb031e14485b188add9466603f78866ca51f024))
- APP-322 terassos project filters UI ([#2487](https://github.com/regen-network/regen-web/issues/2487)) ([b883f3e](https://github.com/regen-network/regen-web/commit/b883f3ec77136e099d25debf593231dfa0a823eb))
- APP-324 Tebu Banner ([#2485](https://github.com/regen-network/regen-web/issues/2485)) ([61ba690](https://github.com/regen-network/regen-web/commit/61ba6908ad885cc7c9112f4483091dd9aff19d8e))
- APP-326 project page tebu factors UI ([#2516](https://github.com/regen-network/regen-web/issues/2516)) ([012fba2](https://github.com/regen-network/regen-web/commit/012fba2b90629e2892ccae6145e3caa77e9a5940))
- APP-328 compliance market info ([#2537](https://github.com/regen-network/regen-web/issues/2537)) ([7ffee7b](https://github.com/regen-network/regen-web/commit/7ffee7bdeac35f3040a6e4ec0908bfe1ce3e2984))
- APP-330 disable "edit profile" and "settings" user menu items if using … ([#2475](https://github.com/regen-network/regen-web/issues/2475)) ([7699a01](https://github.com/regen-network/regen-web/commit/7699a01dfd31907c9c9e2d5d2f9dacc9df311433))
- APP-342 user profile certificate multiple denom ([#2533](https://github.com/regen-network/regen-web/issues/2533)) ([16eed46](https://github.com/regen-network/regen-web/commit/16eed465582b7292cb7f64354ded2d3446a19210))
- APP-352 buying options filter ([#2575](https://github.com/regen-network/regen-web/issues/2575)) ([7e52853](https://github.com/regen-network/regen-web/commit/7e528539589ae32af0a22bbc452f11c06ddfbcb1))
- APP-360 redirect to project buy after google login ([#2494](https://github.com/regen-network/regen-web/issues/2494)) ([183d001](https://github.com/regen-network/regen-web/commit/183d00109fa81fa0167c6c9d73c6e1ddbd125f9f))
- APP-361 buy success ([#2519](https://github.com/regen-network/regen-web/issues/2519)) ([bbb9cc7](https://github.com/regen-network/regen-web/commit/bbb9cc763eb9f2c6f8f24489a1ce4b8c398c439c))
- APP-364 order summary card ([#2498](https://github.com/regen-network/regen-web/issues/2498)) ([01f2590](https://github.com/regen-network/regen-web/commit/01f259017bfdb7ac357c5019483b03a3c4e7ced9))
- APP-365 use new buy credits flow on Project cards ([#2503](https://github.com/regen-network/regen-web/issues/2503)) ([082e8aa](https://github.com/regen-network/regen-web/commit/082e8aac781a4bfac40f0a7e356a20ffbffaeb2f))
- APP-366 account orders ([#2566](https://github.com/regen-network/regen-web/issues/2566)) ([55d411d](https://github.com/regen-network/regen-web/commit/55d411d18cf6c26b6a5077bedb2c6f5891637072))
- APP-368 add user balance error in buy credits form ([#2501](https://github.com/regen-network/regen-web/issues/2501)) ([9965e6c](https://github.com/regen-network/regen-web/commit/9965e6c51cc2fa2059d7b960963d62f23b40b076))
- APP-374 header navigation toggle ([#2581](https://github.com/regen-network/regen-web/issues/2581)) ([77cf40a](https://github.com/regen-network/regen-web/commit/77cf40a9194dd09864ba0af089e907aac4ac5d02))
- APP-375 update /profile routes to be under /dashboard and /dashboard/admin ([#2505](https://github.com/regen-network/regen-web/issues/2505)) ([91d5a6d](https://github.com/regen-network/regen-web/commit/91d5a6d7fb0c033f68795355093abcb6a55a27ef))
- APP-395 hide in the UI the anonymous purchasing ([#2535](https://github.com/regen-network/regen-web/issues/2535)) ([50e7039](https://github.com/regen-network/regen-web/commit/50e7039b3e76ac35a119d7dccc2817cdea3170ab))
- APP-396 two decimal digits for usd amount ([#2544](https://github.com/regen-network/regen-web/issues/2544)) ([27e158b](https://github.com/regen-network/regen-web/commit/27e158b8d3198694a6fa6beb33a01e20542ced79))
- APP-399 "how to purchase credits" popup when user is not logged in with keplr and no fiat credits available ([#2577](https://github.com/regen-network/regen-web/issues/2577)) ([4604e43](https://github.com/regen-network/regen-web/commit/4604e435dda7290effd3e3006edb642cff257578))
- APP-412 add NotFoundPage when no project is found ([#2521](https://github.com/regen-network/regen-web/issues/2521)) ([1d91cfb](https://github.com/regen-network/regen-web/commit/1d91cfb3bec609e572ee232b8204e75da8759a85))
- APP-419 use Montserrat font by default ([#2513](https://github.com/regen-network/regen-web/issues/2513)) ([8efd5cf](https://github.com/regen-network/regen-web/commit/8efd5cf2b8a4710d3213afac6b0bea97d82384cc))
- APP-427 terrasos footer update ([#2532](https://github.com/regen-network/regen-web/issues/2532)) ([ea549b1](https://github.com/regen-network/regen-web/commit/ea549b13bcb27cf3d3e491b3507e611e431be9c6))
- APP-439 display additional info for offchain project too if custom/unknown fields ([#2527](https://github.com/regen-network/regen-web/issues/2527)) ([3421b46](https://github.com/regen-network/regen-web/commit/3421b4694a3c3b37ecac273424e3998959331f1b))
- APP-440 get project impact from project metadata ([#2528](https://github.com/regen-network/regen-web/issues/2528)) ([d17e8b9](https://github.com/regen-network/regen-web/commit/d17e8b95bd5d93237ec6732cdf56c3d3ade38a8e))
- APP-441 update account name during buy credits flow ([#2596](https://github.com/regen-network/regen-web/issues/2596)) ([661ff7f](https://github.com/regen-network/regen-web/commit/661ff7f10b3d07b0c97aa96a1ccfeff67b693955))
- APP-442 Update app title and metatags for Terrasos app ([#2530](https://github.com/regen-network/regen-web/issues/2530)) ([361139d](https://github.com/regen-network/regen-web/commit/361139ddfc1683175b7d60cdc28146044c864f96))
- APP-444 Navigate to Regen marketplace app for certain internal links from Terrasos app ([#2531](https://github.com/regen-network/regen-web/issues/2531)) ([edf7c8f](https://github.com/regen-network/regen-web/commit/edf7c8ffb53a6822098b9814239e049879fb71c5))
- APP-461 remove filters for Terrasos and change pagination to 9 ([#2542](https://github.com/regen-network/regen-web/issues/2542)) ([acdb18b](https://github.com/regen-network/regen-web/commit/acdb18b3c24ce2d3229e207e9f81d3cd9235133b))
- APP-508 show book call button on terrasos project bottom banner ([#2565](https://github.com/regen-network/regen-web/issues/2565)) ([7c5dc18](https://github.com/regen-network/regen-web/commit/7c5dc18e45139fe052d22e3fcb09a46a707223cd))
- APP-526 buy flow newsletter checkbox ([#2588](https://github.com/regen-network/regen-web/issues/2588)) ([2d4fdcb](https://github.com/regen-network/regen-web/commit/2d4fdcbe0f390dd75879d5470d09c31dfc62dbeb))
- APP-529 receipt modal for crypto purchases ([#2586](https://github.com/regen-network/regen-web/issues/2586)) ([4051daa](https://github.com/regen-network/regen-web/commit/4051daa8fe061c94957e6f1664cf8225a0c0c405))
- APP-545 mobile projects filters ([#2595](https://github.com/regen-network/regen-web/issues/2595)) ([56601df](https://github.com/regen-network/regen-web/commit/56601df47ef9ce3e233f1041e628b6690bf8368f))
- APP-551 crypto purchase email ([#2599](https://github.com/regen-network/regen-web/issues/2599)) ([c820042](https://github.com/regen-network/regen-web/commit/c820042db60ada0552ecc1529e7a40b12274350f))
- clean up BuyCreditsModal in /storefront ([5ebc3a8](https://github.com/regen-network/regen-web/commit/5ebc3a899781b2d35b1ad1f2eaed89bd57d65a48))
- filter projects by type ([#2510](https://github.com/regen-network/regen-web/issues/2510)) ([1067b69](https://github.com/regen-network/regen-web/commit/1067b694ebe3a5a4211d9ebea2bebb6da5c3ae2d))
- handle remaining translations ([#2478](https://github.com/regen-network/regen-web/issues/2478)) ([7679e9d](https://github.com/regen-network/regen-web/commit/7679e9d328ede43c13dd231ab571a37adfeb1a75))
- hide unused elements ([#2518](https://github.com/regen-network/regen-web/issues/2518)) ([4e96f56](https://github.com/regen-network/regen-web/commit/4e96f56bfbb60f524a5a39ba3d75964d49e461fc))
- remove "Trade" menu item from RegistryLayout.config.tsx ([a3bf3f1](https://github.com/regen-network/regen-web/commit/a3bf3f1dfe3ca8e73c4c31a5ec71d6569af18a06))
- translate components part3 ([#2451](https://github.com/regen-network/regen-web/issues/2451)) ([1990dd1](https://github.com/regen-network/regen-web/commit/1990dd19072edc01628a88eb2410abd327152cf9))
- translate web-components from header to inputs ([#2468](https://github.com/regen-network/regen-web/issues/2468)) ([1813741](https://github.com/regen-network/regen-web/commit/181374134d5afd983c7577cf037dec8ec6605765))
- translate web-components from map to views ([#2476](https://github.com/regen-network/regen-web/issues/2476)) ([5f4f26d](https://github.com/regen-network/regen-web/commit/5f4f26dc7edb6081c106ce50bd1e47a5cb0dfe2d))

## [2.7.5](https://github.com/regen-network/regen-web/compare/v2.7.3...v2.7.5) (2025-01-27)

### Bug Fixes

- install error ([544903c](https://github.com/regen-network/regen-web/commit/544903cb71499b81c34b21e9b95e6d17a4bdab1f))
- remove canvas as a dev dependency ([e9201ea](https://github.com/regen-network/regen-web/commit/e9201eaabb56dd5192286f9daf48addec70332a6))
- remove walletLoaded in Terrasos.Providers ([b0afb16](https://github.com/regen-network/regen-web/commit/b0afb16e70c6fd0bd1de94373e569c7b8de03ea8))
- remove walletLoaded prop from LedgerProvider ([9f0eebf](https://github.com/regen-network/regen-web/commit/9f0eebfae93ee4cc114ca98038d56e87fd04f28f))
- remove walletLoaded prop from LedgerProvider and simplify API fetching logic ([7ef4f3f](https://github.com/regen-network/regen-web/commit/7ef4f3fe8e1e9babec19b49816137235c7ae5ece))
- update API when wallet is loaded ([ebc2096](https://github.com/regen-network/regen-web/commit/ebc209645bfd393e0ae56592b9650610d167c29d))

## [2.7.4](https://github.com/regen-network/regen-web/compare/v2.7.3...v2.7.4) (2024-10-25)

### Bug Fixes

- install error ([544903c](https://github.com/regen-network/regen-web/commit/544903cb71499b81c34b21e9b95e6d17a4bdab1f))

## [2.7.3](https://github.com/regen-network/regen-web/compare/v2.7.2...v2.7.3) (2024-09-24)

### Bug Fixes

- add overflow-hidden class to PostForm gallery items ([d35613b](https://github.com/regen-network/regen-web/commit/d35613bf9fe1361a6afc20ec72a3fbbe3886d59b))

## [2.7.2](https://github.com/regen-network/regen-web/compare/v2.7.1...v2.7.2) (2024-09-12)

### Bug Fixes

- revert to @netlify/plugin-nextjs v4 ([68bebb0](https://github.com/regen-network/regen-web/commit/68bebb0c38de9d85271fe4e2326b9a08bd1e253b))

## [2.7.1](https://github.com/regen-network/regen-web/compare/v2.7.0...v2.7.1) (2024-09-11)

### Bug Fixes

- delete post success banner and redirect ([cca8177](https://github.com/regen-network/regen-web/commit/cca8177a21e0f645e029c37c1d8b92fff3807935))

# [2.7.0](https://github.com/regen-network/regen-web/compare/v2.6.5...v2.7.0) (2024-09-11)

### Bug Fixes

- render photo credit field only for images in EditFileForm ([#2432](https://github.com/regen-network/regen-web/issues/2432)) ([b82ad04](https://github.com/regen-network/regen-web/commit/b82ad048aca187056d9b6f582fceae1e41a1e199))
- add condition for private post with token ([#2430](https://github.com/regen-network/regen-web/issues/2430)) ([ea19fd9](https://github.com/regen-network/regen-web/commit/ea19fd9a0cb74816fc69319e93aa2806a8a86161))
- add state to control visibility of files window ([#2437](https://github.com/regen-network/regen-web/issues/2437)) ([bbdd94a](https://github.com/regen-network/regen-web/commit/bbdd94a434bee159bd6300a20e95279f2d571c81))
- all posts link icon hover color ([#2429](https://github.com/regen-network/regen-web/issues/2429)) ([5a01bbf](https://github.com/regen-network/regen-web/commit/5a01bbf94257400c1578cc4d7c8f64d24cff0cfd))
- APP-135 update Save button disabled functionality and styles ([#2396](https://github.com/regen-network/regen-web/issues/2396)) ([2bb89d9](https://github.com/regen-network/regen-web/commit/2bb89d93aff5bd99a7377327b9136f662a01c7dd))
- APP-138 long story text width ([#2392](https://github.com/regen-network/regen-web/issues/2392)) ([19cc159](https://github.com/regen-network/regen-web/commit/19cc159364f8b681481fb134b0e10cf2d7afae2a))
- APP-147 project size always displayed as hectares in BasicInfoForm ([#2386](https://github.com/regen-network/regen-web/issues/2386)) ([7e84ca8](https://github.com/regen-network/regen-web/commit/7e84ca899a9603c30ad7f74d46abdd7557a0c581))
- APP-178 display UTC batch start/end dates ([#2391](https://github.com/regen-network/regen-web/issues/2391)) ([78dd52e](https://github.com/regen-network/regen-web/commit/78dd52ebb9fca188ecb0a18023c5cac60c87fdd9))
- APP-237 use offChainProjectId in PostFlow on onchain project data stream ([#2426](https://github.com/regen-network/regen-web/issues/2426)) ([879da08](https://github.com/regen-network/regen-web/commit/879da08a05dc36a374df6df364341afb0dcc1f1c))
- APP-238 pin position on post file location picker ([#2440](https://github.com/regen-network/regen-web/issues/2440)) ([e8f1e0f](https://github.com/regen-network/regen-web/commit/e8f1e0f12a80bcaa2b56330456b5e882b2ac29dd))
- APP-262 APP-303 create post files rendering ([#2436](https://github.com/regen-network/regen-web/issues/2436)) ([13f1d7e](https://github.com/regen-network/regen-web/commit/13f1d7e2ec4153a6f4f9c5e0e2a05542d73e5a49))
- APP-277 entering latitude, longitude in the location field ([#2448](https://github.com/regen-network/regen-web/issues/2448)) ([dd31dae](https://github.com/regen-network/regen-web/commit/dd31dae250961aaabd2de48c6a457301531b2623))
- APP-294 mobile post map icons ([#2455](https://github.com/regen-network/regen-web/issues/2455)) ([422a9a5](https://github.com/regen-network/regen-web/commit/422a9a5ae2b8fe06c3a6a1f63fcbfb4d74beae2e))
- APP-295 set Edit Profile form as dirty on image change ([#2459](https://github.com/regen-network/regen-web/issues/2459)) ([3f40499](https://github.com/regen-network/regen-web/commit/3f40499b943a8a60ba203c9f475d89cadf1c53f2))
- APP-296 set published to true after on chain project created ([#2458](https://github.com/regen-network/regen-web/issues/2458)) ([af3a622](https://github.com/regen-network/regen-web/commit/af3a6223cf3f5e0e4e1f4006d4ba51ab34142af8))
- APP-299 fix mobile padding on PostFilesPublic map ([#2456](https://github.com/regen-network/regen-web/issues/2456)) ([4814cd5](https://github.com/regen-network/regen-web/commit/4814cd5aef368d242f49a8ce67173a5cb41618cb))
- APP-307 user menu translate issue ([#2445](https://github.com/regen-network/regen-web/issues/2445)) ([cd4ea08](https://github.com/regen-network/regen-web/commit/cd4ea082aee93e03c59fe1f6628f805bb5556f53))
- APP-310 create post draft disabled ([#2457](https://github.com/regen-network/regen-web/issues/2457)) ([5a1fcb8](https://github.com/regen-network/regen-web/commit/5a1fcb83450b14f7dc9ee462c40f1f08455e66a9))
- APP-316 decoding file URLs ([#2462](https://github.com/regen-network/regen-web/issues/2462)) ([7f0f673](https://github.com/regen-network/regen-web/commit/7f0f6739e0933ad7121c07246de8c5748d3dc16e))
- APP-331 close PostFlow modal on sign tx success ([#2465](https://github.com/regen-network/regen-web/issues/2465)) ([065adcc](https://github.com/regen-network/regen-web/commit/065adccf93f35bb8c88417fe19f3eaf5d1838ca6))
- APP-335 add icon for video files in data post map ([#2463](https://github.com/regen-network/regen-web/issues/2463)) ([c025948](https://github.com/regen-network/regen-web/commit/c0259486cb72ce5c85ae7cf2de9608f48088d8df))
- APP-366 storybook issue on story change ([#2467](https://github.com/regen-network/regen-web/issues/2467)) ([57c18a8](https://github.com/regen-network/regen-web/commit/57c18a88a70c3089a3c8cf3a79c2b623bf962268))
- profile portfolio issue ([#2446](https://github.com/regen-network/regen-web/issues/2446)) ([d3f2b91](https://github.com/regen-network/regen-web/commit/d3f2b9192f4b1c6a8373ce3419f03c326c700feb))
- remove onLoad method and use only initialViewState in PostFiles.… ([#2431](https://github.com/regen-network/regen-web/issues/2431)) ([d56b5a8](https://github.com/regen-network/regen-web/commit/d56b5a825ebd12757cf1ccd8e351e05d185ee9e6))
- storybook issue with vite react plugin ([#2438](https://github.com/regen-network/regen-web/issues/2438)) ([3053ba2](https://github.com/regen-network/regen-web/commit/3053ba264993d09dbae3d9ea3adce7fedd788916))
- storybook vite config ([#2406](https://github.com/regen-network/regen-web/issues/2406)) ([7e79f44](https://github.com/regen-network/regen-web/commit/7e79f4493f31649ec95277a1656f4723258c05cb))
- temporarily remove `regen:projectDeveloper` from Project Metadata form omitted keys ([#2400](https://github.com/regen-network/regen-web/issues/2400)) ([3d343b0](https://github.com/regen-network/regen-web/commit/3d343b0732061f1eab8fcba30d3c8f3875b4b6c6))
- WWW-4 google analytics on all website pages ([#2395](https://github.com/regen-network/regen-web/issues/2395)) ([7fc7ba6](https://github.com/regen-network/regen-web/commit/7fc7ba645078c95102344e599f277296d1e72e86))

### Features

- APP-115 account merging ([#2370](https://github.com/regen-network/regen-web/issues/2370)) ([d2f91e6](https://github.com/regen-network/regen-web/commit/d2f91e603a6ca361a5a2d92aff3719b0ee17f092))
- APP-150 add featured projects sorting on /projects page ([#2387](https://github.com/regen-network/regen-web/issues/2387)) ([0937aa9](https://github.com/regen-network/regen-web/commit/0937aa96d2b27dd29c1939b23b930eb6537c7c1d))
- APP-155 update VideoInput to detect valid url and display error ([#2385](https://github.com/regen-network/regen-web/issues/2385)) ([e272b77](https://github.com/regen-network/regen-web/commit/e272b77a09f5c7ec04feacb0b18da7e4f2a416b3))
- APP-176 fallback to on-chain image if no off-chain project metadata is defined ([#2397](https://github.com/regen-network/regen-web/issues/2397)) ([34892f3](https://github.com/regen-network/regen-web/commit/34892f3ec617da91dbef82c36fdfb4df74a6c8e9))
- APP-177 add colors based on post file type in gallery/map view ([#2388](https://github.com/regen-network/regen-web/issues/2388)) ([fa2f80b](https://github.com/regen-network/regen-web/commit/fa2f80b07c7d6289d4d5801169cfb83d1f9ff9ed))
- APP-183 attach signature to data post + APP-240 ([#2423](https://github.com/regen-network/regen-web/issues/2423)) ([5373c43](https://github.com/regen-network/regen-web/commit/5373c4319ac8bfe7e87c88783a8a4492278a1c72))
- APP-188 delete post ([#2409](https://github.com/regen-network/regen-web/issues/2409)) ([b9220b5](https://github.com/regen-network/regen-web/commit/b9220b5ed159a3d667337b36d082cf5ecae43e7f))
- APP-189 post secret link ([#2401](https://github.com/regen-network/regen-web/issues/2401)) ([be1e1e6](https://github.com/regen-network/regen-web/commit/be1e1e69b1912ca7717bbdc7c72483c5ac5e0b0e))
- APP-194 add prev/next post functionality ([#2398](https://github.com/regen-network/regen-web/issues/2398)) ([7ba2017](https://github.com/regen-network/regen-web/commit/7ba2017786251aca5f6e19018e517c97b82182f3))
- APP-195 files preview ([#2403](https://github.com/regen-network/regen-web/issues/2403)) ([a295de2](https://github.com/regen-network/regen-web/commit/a295de25be2d39cfe9809895aa5008e3f6ac0410))
- APP-200 create post close confirmation modal ([#2405](https://github.com/regen-network/regen-web/issues/2405)) ([8c914f6](https://github.com/regen-network/regen-web/commit/8c914f6a1958d8b5a22726df1805375a2594db22))
- APP-201 buy credits flow step 1 ([#2408](https://github.com/regen-network/regen-web/issues/2408)) ([a622abb](https://github.com/regen-network/regen-web/commit/a622abb5e2329869490bf8714dc93991f4d8d404))
- APP-202 buy credits step 2 ([#2418](https://github.com/regen-network/regen-web/issues/2418)) ([30e0bcb](https://github.com/regen-network/regen-web/commit/30e0bcb7e629ced57b301b9d51e4723015b7fafd))
- APP-203 buy credits step 3 ([#2419](https://github.com/regen-network/regen-web/issues/2419)) ([9eac1f0](https://github.com/regen-network/regen-web/commit/9eac1f0f6963f94c8d6b822fb4e49acb3a4b787a))
- APP-214 sold out projects ([#2414](https://github.com/regen-network/regen-web/issues/2414)) ([7287d5f](https://github.com/regen-network/regen-web/commit/7287d5f58682578dbcb0341063ed3a9702e2c370))
- APP-218 add create post to SellOrdersActionsBar ([#2427](https://github.com/regen-network/regen-web/issues/2427)) ([fb9c906](https://github.com/regen-network/regen-web/commit/fb9c906d84adb5e96293042e1238a51dd5cc12d9))
- APP-228 draft posts ([#2453](https://github.com/regen-network/regen-web/issues/2453)) ([dfd6a23](https://github.com/regen-network/regen-web/commit/dfd6a232494282ff1932b0bc8640d25e820ebafb))
- APP-23 project data stream ([#2390](https://github.com/regen-network/regen-web/issues/2390)) ([d28906d](https://github.com/regen-network/regen-web/commit/d28906de6f57befbcc16f5e1a4c545ecaffacae8))
- APP-24 create post ([#2381](https://github.com/regen-network/regen-web/issues/2381)) ([bad6016](https://github.com/regen-network/regen-web/commit/bad6016ceb9f365a9150588d1ac7883b22c5213b))
- APP-243 disable create post button in keplr mobile ([#2433](https://github.com/regen-network/regen-web/issues/2433)) ([df0908f](https://github.com/regen-network/regen-web/commit/df0908f2b0f65c1cdf17697a28e0af3007f2c8dd))
- APP-25 post page ([#2384](https://github.com/regen-network/regen-web/issues/2384)) ([23581c8](https://github.com/regen-network/regen-web/commit/23581c8ca0c2f00dd3e76dac5c0ebca85d0a1507))
- APP-297 render urls in post comment as hyperlinks ([#2460](https://github.com/regen-network/regen-web/issues/2460)) ([4c84ce4](https://github.com/regen-network/regen-web/commit/4c84ce4e3824f3e6d8b6106fff173a0a4cf1575f))
- APP-313 add video controls ([#2461](https://github.com/regen-network/regen-web/issues/2461)) ([c6f773e](https://github.com/regen-network/regen-web/commit/c6f773eb34bb686e7dcbc4ec3dee34d7470a2a86))
- enable marketplace customization ([#2407](https://github.com/regen-network/regen-web/issues/2407)) ([eed7ab9](https://github.com/regen-network/regen-web/commit/eed7ab9181f226b5d516557f9683f639eb5b455a))
- pages translation part 2 ([#2415](https://github.com/regen-network/regen-web/issues/2415)) ([9306fb2](https://github.com/regen-network/regen-web/commit/9306fb28f62d06b9fe7aa41e446e2c88004df7d2))
- pages translation part4 ([#2444](https://github.com/regen-network/regen-web/issues/2444)) ([7381ba9](https://github.com/regen-network/regen-web/commit/7381ba9e7b5411778398f9cb6e99e38ec6583696))
- trad components part1 ([#2447](https://github.com/regen-network/regen-web/issues/2447)) ([30b2f42](https://github.com/regen-network/regen-web/commit/30b2f42c841dd7c178192ad78628e68090fdcaf1))
- trad components part2 ([#2449](https://github.com/regen-network/regen-web/issues/2449)) ([6ab5e84](https://github.com/regen-network/regen-web/commit/6ab5e84cc9f829851bd9c91ccb67c4a42535453f))
- trad pages part3 ([#2441](https://github.com/regen-network/regen-web/issues/2441)) ([5dbd517](https://github.com/regen-network/regen-web/commit/5dbd517efc9a0b1cb883d421c056cb52679182a4))
- translate features ([#2450](https://github.com/regen-network/regen-web/issues/2450)) ([71ea2c4](https://github.com/regen-network/regen-web/commit/71ea2c466261f0ecd4fe99f14aedf3ddf54127dc))
- translate web components part1 ([#2454](https://github.com/regen-network/regen-web/issues/2454)) ([80e59d0](https://github.com/regen-network/regen-web/commit/80e59d0e7d12a0fdc50cf125fdd53ca7fcb568c2))
- translate web-components from Document to forms ([#2464](https://github.com/regen-network/regen-web/issues/2464)) ([4570801](https://github.com/regen-network/regen-web/commit/4570801995f047d11c2ee61bc4d7bf10830e9114))

## [2.6.5](https://github.com/regen-network/regen-web/compare/v2.6.4...v2.6.5) (2024-08-16)

### Bug Fixes

- APP-283 file upload ([#2435](https://github.com/regen-network/regen-web/issues/2435)) ([e4eb2f3](https://github.com/regen-network/regen-web/commit/e4eb2f35ad64e836dbfe9246f67f0c23491442f3))

## [2.6.4](https://github.com/regen-network/regen-web/compare/v2.6.3...v2.6.4) (2024-08-08)

**Note:** Version bump only for package regen-web

## [2.6.3](https://github.com/regen-network/regen-web/compare/v2.6.2...v2.6.3) (2024-07-29)

### Bug Fixes

- enable autoretire checked by default ([14c1d48](https://github.com/regen-network/regen-web/commit/14c1d48363656854ed67c5d2c9e32a38af78cfe0))
- enableAutoRetire default value and sell orders query ([e057611](https://github.com/regen-network/regen-web/commit/e057611cbb7e61722b0db8ad6fbc354452eb17bb))

## [2.6.2](https://github.com/regen-network/regen-web/compare/v2.6.1...v2.6.2) (2024-07-29)

### Bug Fixes

- put all web-www env var in web-www/netlify.toml ([e8892c3](https://github.com/regen-network/regen-web/commit/e8892c3af356ce4ab9e6ef67f5b5039961f87ac6))
- use @netlify/plugin-nextjs v4 and separate netlify.toml files ([ece146f](https://github.com/regen-network/regen-web/commit/ece146f0d7893f4b355424129363b82714b9d213))

## [2.6.1](https://github.com/regen-network/regen-web/compare/v2.6.0...v2.6.1) (2024-06-06)

### Bug Fixes

- add missing allImages to Gallery on project page ([07ff8c9](https://github.com/regen-network/regen-web/commit/07ff8c9dfac2ff3141e6713c4edf4f5169b05ec7))

# [2.6.0](https://github.com/regen-network/regen-web/compare/v2.5.1...v2.6.0) (2024-05-30)

### Bug Fixes

- add prefinance sanity content to /projects/prefinance ([#2361](https://github.com/regen-network/regen-web/issues/2361)) ([6c0550a](https://github.com/regen-network/regen-web/commit/6c0550a436070468efe4e3a8a56b5d296e6c9ddc))
- APP-102 truncate profile name/email in user menu ([#2368](https://github.com/regen-network/regen-web/issues/2368)) ([995f5d6](https://github.com/regen-network/regen-web/commit/995f5d6e15dccb294574da40ab2e8ac6f245c63b))
- APP-103 ecosystem tags margin bottom ([#2358](https://github.com/regen-network/regen-web/issues/2358)) ([148feb6](https://github.com/regen-network/regen-web/commit/148feb6541ca1b83e8e0fb312498a4e52c2ae159))
- APP-104 show prefinance projects in all projects ([#2352](https://github.com/regen-network/regen-web/issues/2352)) ([7630bfc](https://github.com/regen-network/regen-web/commit/7630bfc3086d714e1b2104135c11a7ce5923d8e0))
- APP-112 project and credit class pagination ([#2356](https://github.com/regen-network/regen-web/issues/2356)) ([cbe749f](https://github.com/regen-network/regen-web/commit/cbe749f4447adf11c48d57f346d5d98f2df1d5ed))
- APP-113 logging in from buy button ([#2371](https://github.com/regen-network/regen-web/issues/2371)) ([529cdbf](https://github.com/regen-network/regen-web/commit/529cdbf92f10ff85eb07dcd8bbc5fcb434dcaa22))
- APP-114 edit profile ([#2355](https://github.com/regen-network/regen-web/issues/2355)) ([a84b291](https://github.com/regen-network/regen-web/commit/a84b2912e7cbc4639e1c88c081f862a59ee8f0ab))
- APP-126 adding multiple files at once to MediaForm gallery photos ([#2357](https://github.com/regen-network/regen-web/issues/2357)) ([60117a3](https://github.com/regen-network/regen-web/commit/60117a39e0ba4e90781e462c78cb79f91546ae13))
- APP-127 replace confirmation code when logging in with email ([#2359](https://github.com/regen-network/regen-web/issues/2359)) ([719d50d](https://github.com/regen-network/regen-web/commit/719d50dcd44f2c106784da81d1c21c9ffc3a4302))
- APP-128 only display 'or, log in with email/social' if wallets available in log in modal ([#2364](https://github.com/regen-network/regen-web/issues/2364)) ([75f53cb](https://github.com/regen-network/regen-web/commit/75f53cb58e7fc5983248e9775a370d819119440a))
- APP-139 upload modal layout ([#2375](https://github.com/regen-network/regen-web/issues/2375)) ([7656580](https://github.com/regen-network/regen-web/commit/76565800b76562c96df3e7aabdd914bde90d5d64))
- APP-88 fix certificate share URL ([#2337](https://github.com/regen-network/regen-web/issues/2337)) ([55dfec0](https://github.com/regen-network/regen-web/commit/55dfec0adc6fe3543726000d578dbd996af013d6))
- APP-89 story text covered by media on project page ([#2343](https://github.com/regen-network/regen-web/issues/2343)) ([edc9e6f](https://github.com/regen-network/regen-web/commit/edc9e6fd25267273dcf7e48a929849d23ff3939a))
- APP-92 create batch form projects dropdown shows projects by admin instead of class issuers ([#2342](https://github.com/regen-network/regen-web/issues/2342)) ([01512b8](https://github.com/regen-network/regen-web/commit/01512b80a822b8eaa83627adced7d871a88b6724))
- APP-95 projects from a Keplr wallet login show up when logged in via a new account ([#2345](https://github.com/regen-network/regen-web/issues/2345)) ([7735616](https://github.com/regen-network/regen-web/commit/773561621dc0914c91572976ce495d7b1406cba7))
- connecting with wallet connect on mobile ([#2377](https://github.com/regen-network/regen-web/issues/2377)) ([2ca5d73](https://github.com/regen-network/regen-web/commit/2ca5d73db1e2501df48bd0d5c6cbea603ab4fac5))
- WWW-1 website redirects ([#2369](https://github.com/regen-network/regen-web/issues/2369)) ([9ccf6be](https://github.com/regen-network/regen-web/commit/9ccf6be8b77dbb007f397d9a850b017da7cb9a3a))

### Features

- APP-108 edit/view project buttons ([#2351](https://github.com/regen-network/regen-web/issues/2351)) ([60a37eb](https://github.com/regen-network/regen-web/commit/60a37ebb8539e0b7de400f9b2555f644d7ac93ff))
- APP-136 show warning when clicking "view project" from project edit with unsaved changes ([#2363](https://github.com/regen-network/regen-web/issues/2363)) ([dfc343b](https://github.com/regen-network/regen-web/commit/dfc343bc8e3f19c6123e55f9c96f1a7daa244d89))
- APP-140 add a popup with basic info about offchain project pages for users ([#2374](https://github.com/regen-network/regen-web/issues/2374)) ([b3e06e8](https://github.com/regen-network/regen-web/commit/b3e06e81911b94bb90d332c48a7b47e9f74acf39))
- APP-16 files drag & drop ([#2338](https://github.com/regen-network/regen-web/issues/2338)) ([5fe29d7](https://github.com/regen-network/regen-web/commit/5fe29d78e7ede07d6525200be85bfa3bb449344b))
- APP-18 upload multiple photos in project media form gallery photo by selecting multiple files in file browser ([#2346](https://github.com/regen-network/regen-web/issues/2346)) ([5ad719e](https://github.com/regen-network/regen-web/commit/5ad719e83f843c0bd43828707e61098ce8b089a1))
- APP-19 generate project slug based on project name ([#2335](https://github.com/regen-network/regen-web/issues/2335)) ([0313c8c](https://github.com/regen-network/regen-web/commit/0313c8c50ca40e998e55c9aa6bb28b20eea05d19))
- APP-39 draft project tag ([#2341](https://github.com/regen-network/regen-web/issues/2341)) ([469d0b1](https://github.com/regen-network/regen-web/commit/469d0b1fdf36daaae0bffbdabd962e4e7fb8268c))
- APP-9 Add a banner at top of project pages and individual profile page on first view ([#2336](https://github.com/regen-network/regen-web/issues/2336)) ([4cb477b](https://github.com/regen-network/regen-web/commit/4cb477baaad89481d7484dbb4ec1cfba1132480d))
- APP-98 project cards update ([#2372](https://github.com/regen-network/regen-web/issues/2372)) ([59b1067](https://github.com/regen-network/regen-web/commit/59b10677e24640ac9dfc4b082237c19f95cb094f))
- change default filters on project list page. ([#2365](https://github.com/regen-network/regen-web/issues/2365)) ([611872d](https://github.com/regen-network/regen-web/commit/611872d5a4ec446c52414949266c8c1e02a7c9c1))
- get ecosystemType primarily from projectMetadata ([e1d74df](https://github.com/regen-network/regen-web/commit/e1d74df726ab2c81c384e81a25d76491b75c37aa))
- post files map / gallery view UI APP-48 ([#2273](https://github.com/regen-network/regen-web/issues/2273)) ([154502d](https://github.com/regen-network/regen-web/commit/154502dfcf3355b66b56381ec3f7c73d9d0d8a5b))

## [2.5.1](https://github.com/regen-network/regen-web/compare/v2.5.0...v2.5.1) (2024-05-23)

### Bug Fixes

- APP-167 use atomscan as block explorer ([#2373](https://github.com/regen-network/regen-web/issues/2373)) ([44300ea](https://github.com/regen-network/regen-web/commit/44300ea2b60fc3f21aa68cf7919f674c4fb50142))

# [2.5.0](https://github.com/regen-network/regen-web/compare/v2.4.1...v2.5.0) (2024-05-15)

### Features

- get ecosystemType primarily from projectMetadata ([a05c800](https://github.com/regen-network/regen-web/commit/a05c800eb8ccd8798646a8ed52f1984b0b1cfaf5))

## [2.4.1](https://github.com/regen-network/regen-web/compare/v2.4.0...v2.4.1) (2024-05-09)

### Bug Fixes

- use useQueryIsIssuer hook instead of useProfileItems ([6f795e1](https://github.com/regen-network/regen-web/commit/6f795e1cbf46ec7623c7badf550888ebb162b8bf))

# [2.4.0](https://github.com/regen-network/regen-web/compare/v2.3.0...v2.4.0) (2024-04-24)

### Bug Fixes

- add ListProject ([af27d19](https://github.com/regen-network/regen-web/commit/af27d195787f85d19478311f5ce56f23b72888ad))
- clean up ([93fc78d](https://github.com/regen-network/regen-web/commit/93fc78d0afd8d780ae33bf09c106a9015dc173f4))
- lint ([e340960](https://github.com/regen-network/regen-web/commit/e34096065793714b399f26cc50b9022ceef7f1af))
- mobile font size ([9c821af](https://github.com/regen-network/regen-web/commit/9c821af1d237722012f7d0c2d53af5c0a5b5beab))
- ts error ([46b1377](https://github.com/regen-network/regen-web/commit/46b1377cb1d01a863a8bc3ae1b593655f6807f52))

### Features

- add list project CTA ([3c951e9](https://github.com/regen-network/regen-web/commit/3c951e9529048ff9d1942b189f684324b5aa2547))

# [2.3.0](https://github.com/regen-network/regen-web/compare/v2.2.1...v2.3.0) (2024-04-09)

### Bug Fixes

- add credentials to DELETE /files request ([#2318](https://github.com/regen-network/regen-web/issues/2318)) ([148c4a4](https://github.com/regen-network/regen-web/commit/148c4a41846804771fa993b575556d4a7ac2813c))
- add dropdown items to projects menu item ([#2307](https://github.com/regen-network/regen-web/issues/2307)) ([f3a6cae](https://github.com/regen-network/regen-web/commit/f3a6cae7b0b6834479ca8ec7fb931d9842ccc875))
- APP-83 keep unapproved projects on public profile projects tab ([#2334](https://github.com/regen-network/regen-web/issues/2334)) ([ff21f68](https://github.com/regen-network/regen-web/commit/ff21f68f8b1fef83623f85d6200c3afc76c79382))
- ledger/projects queries optimization ([#2315](https://github.com/regen-network/regen-web/issues/2315)) ([dd22eae](https://github.com/regen-network/regen-web/commit/dd22eaeddb1c3bbc58cc0dddf8cadd1b0393157c))
- redirect project page from off chain UUID to slug based URL ([#2317](https://github.com/regen-network/regen-web/issues/2317)) ([fd9d895](https://github.com/regen-network/regen-web/commit/fd9d8950459a393bc204750529237c37195a39a3))
- roles form missing image upload and empty wallet address bug ([#2305](https://github.com/regen-network/regen-web/issues/2305)) ([a89a743](https://github.com/regen-network/regen-web/commit/a89a7433db9d432f4ee2d915ea7c1192bea33026))
- safari horizontal scroll with content overflow APP-1 ([#2328](https://github.com/regen-network/regen-web/issues/2328)) ([55231bb](https://github.com/regen-network/regen-web/commit/55231bbffbafe4c167750ad561f62462c1edf7b6))
- use activeAccount addr in profile link ([#2320](https://github.com/regen-network/regen-web/issues/2320)) ([cc7dc4f](https://github.com/regen-network/regen-web/commit/cc7dc4f15ed26e94fb9f64b6af91f7407f451149))

### Features

- add loading spinner when file gets uploaded APP-10 ([#2326](https://github.com/regen-network/regen-web/issues/2326)) ([c0fc8b3](https://github.com/regen-network/regen-web/commit/c0fc8b31669bacd95b4e945ed69f6cb22b0d4206))
- add new web2 login tracking events ([#2310](https://github.com/regen-network/regen-web/issues/2310)) ([fa2347a](https://github.com/regen-network/regen-web/commit/fa2347aea088c0a3b840a0f0f4914af127f7f0a2))
- add overrides for credit type and unit information in Sanity for Credit Class pages APP-2 ([#2324](https://github.com/regen-network/regen-web/issues/2324)) ([4eb5a22](https://github.com/regen-network/regen-web/commit/4eb5a22456fe2319fbb5cf5f6c0724a4a3af481f))
- Add Post Card component APP-49 ([#2272](https://github.com/regen-network/regen-web/issues/2272)) ([73789a8](https://github.com/regen-network/regen-web/commit/73789a808e36339a0dbb26c85f77953987421ffa))
- APP-81 Hide ecocredits tab or certificates tab on profiles if tab is "hidden" or if user has no Keplr wallet ([#2333](https://github.com/regen-network/regen-web/issues/2333)) ([ceaa502](https://github.com/regen-network/regen-web/commit/ceaa502053dea3ae62f60d237f373e1569b2e139))

## [2.2.1](https://github.com/regen-network/regen-web/compare/v2.2.0...v2.2.1) (2024-03-06)

### Bug Fixes

- optimized img src ([15856e2](https://github.com/regen-network/regen-web/commit/15856e217bc39ca8b2ed5c8924faf4862cd02592))
- show MobileSigningModal only for keplr mobile ([9bfb120](https://github.com/regen-network/regen-web/commit/9bfb120929b24014653280f2a8e83bf920d2e02d))

# [2.2.0](https://github.com/regen-network/regen-web/compare/v2.1.1...v2.2.0) (2024-03-05)

### Bug Fixes

- save and next button behavior ([#2298](https://github.com/regen-network/regen-web/issues/2298)) ([c1d2fc9](https://github.com/regen-network/regen-web/commit/c1d2fc957dd8abb5a77fe8625fe3fee6333195ec))

### Features

- add project partners ([#2301](https://github.com/regen-network/regen-web/issues/2301)) ([45abc16](https://github.com/regen-network/regen-web/commit/45abc1602c6c127ecfab6731529ba29c023de60a))

## [2.1.1](https://github.com/regen-network/regen-web/compare/v2.1.0...v2.1.1) (2024-02-27)

### Bug Fixes

- font weight in header menu item ([7308108](https://github.com/regen-network/regen-web/commit/73081086a26cc3ad9609cfeec8ad744547cb1d91))
- use projects context instead of re-using useProjects hook ([a4fe201](https://github.com/regen-network/regen-web/commit/a4fe201c426521f6bc517f618a2eb71101c04ce7))

# [2.1.0](https://github.com/regen-network/regen-web/compare/v2.0.0...v2.1.0) (2024-02-27)

### Bug Fixes

- PinIcon on StaticMap (project page) ([#2293](https://github.com/regen-network/regen-web/issues/2293)) ([456eb2f](https://github.com/regen-network/regen-web/commit/456eb2f8d3009f5641156e8c14024a314a6e25a0))
- projects filters ([#2286](https://github.com/regen-network/regen-web/issues/2286)) ([5434c8f](https://github.com/regen-network/regen-web/commit/5434c8f686f2236d39c49c758e472b8644fd8746))

### Features

- add prefinance project and credit class timeline modal ([#2296](https://github.com/regen-network/regen-web/issues/2296)) ([a466f47](https://github.com/regen-network/regen-web/commit/a466f477748602ee2787a40872eb676e2cf900a2))
- prefinance project card ([#2288](https://github.com/regen-network/regen-web/issues/2288)) ([d37e7c7](https://github.com/regen-network/regen-web/commit/d37e7c7e070539d70659bed5f7a469e223169d86))
- use offchain credit class to get primary impact/project benefits ([#2294](https://github.com/regen-network/regen-web/issues/2294)) ([384dbac](https://github.com/regen-network/regen-web/commit/384dbacbe3d7149105f8175a46043fb37b730264))

# [2.0.0](https://github.com/regen-network/regen-web/compare/v1.14.1...v2.0.0) (2024-02-20)

### Bug Fixes

- csrf token refetch ([#2196](https://github.com/regen-network/regen-web/issues/2196)) ([53af644](https://github.com/regen-network/regen-web/commit/53af6448fd20c90629a85b7158f9679b272737c5))
- dots height in ResponsiveSlider ([#2244](https://github.com/regen-network/regen-web/issues/2244)) ([09701d4](https://github.com/regen-network/regen-web/commit/09701d4de5b6b0410a49ce5e952606929ce2afd2))
- edit metadata for on-chain project ([#2242](https://github.com/regen-network/regen-web/issues/2242)) ([f9c0c2e](https://github.com/regen-network/regen-web/commit/f9c0c2e02ab779c32cce6df6a3fd1636fcaac9b1))
- ESLint + existing lints ([#2252](https://github.com/regen-network/regen-web/issues/2252)) ([d9879cf](https://github.com/regen-network/regen-web/commit/d9879cfdd8c2d35b4e2e9215ea902198e73abc9d))
- hide credit class entry if no credit class ([#2214](https://github.com/regen-network/regen-web/issues/2214)) ([f9afea6](https://github.com/regen-network/regen-web/commit/f9afea6d52f86a4e8f424eb57bd65a23dcc2c1b5))
- hide empty additional info on project and credit class pages ([#2231](https://github.com/regen-network/regen-web/issues/2231)) ([0cf312d](https://github.com/regen-network/regen-web/commit/0cf312d088cd98087d78a9c86f05921e123c35a6))
- hide menu items for wc users ([#2241](https://github.com/regen-network/regen-web/issues/2241)) ([ee0e031](https://github.com/regen-network/regen-web/commit/ee0e03127ee56f755ee8a517d1cae0eca5da4033))
- issues with Wallet Connect ([#2269](https://github.com/regen-network/regen-web/issues/2269)) ([56dadef](https://github.com/regen-network/regen-web/commit/56dadefa36be87df870d0c12fb0703b4d412cd65))
- link to view profile ([#2280](https://github.com/regen-network/regen-web/issues/2280)) ([758dece](https://github.com/regen-network/regen-web/commit/758dece2d4ef1bc258769998b90c200f9bbe9b59))
- navigate to profile page on back click on mobile ([#2274](https://github.com/regen-network/regen-web/issues/2274)) ([3c8b84b](https://github.com/regen-network/regen-web/commit/3c8b84b6e7ecca39c9d63270a28eb2a979501c58))
- persist projects filters ([#2215](https://github.com/regen-network/regen-web/issues/2215)) ([1f7edd4](https://github.com/regen-network/regen-web/commit/1f7edd4e17095311c1d70fdeadc7a40b7e51caa0))
- QR code not displayed on first attempt to connect via Wallet Connect on desktop / chromium browsers ([#2279](https://github.com/regen-network/regen-web/issues/2279)) ([69b330a](https://github.com/regen-network/regen-web/commit/69b330a7124b64a49d3ffdd12176126f9c231de5))
- refetch current account projects after project published ([#2270](https://github.com/regen-network/regen-web/issues/2270)) ([9b6a67e](https://github.com/regen-network/regen-web/commit/9b6a67e7a25e6a7c4e404ea41ada7150dc452d3b))
- replay http requests with expired CSRF token ([#2245](https://github.com/regen-network/regen-web/issues/2245)) ([b1f8842](https://github.com/regen-network/regen-web/commit/b1f8842f1f5ba3fede671a38450a3831267dd264))
- UI issues on account settings page ([#2230](https://github.com/regen-network/regen-web/issues/2230)) ([ba2e6b2](https://github.com/regen-network/regen-web/commit/ba2e6b275bde7b2bc6a35d98ff9710d3aa6c2393))
- updates for jaguar pilot ([#2239](https://github.com/regen-network/regen-web/issues/2239)) ([e280d3a](https://github.com/regen-network/regen-web/commit/e280d3a7e88ea9045ed861bc57d438df35bdb107))
- useCallback to define retryCsrfRequest to avoid infinite loop ([#2259](https://github.com/regen-network/regen-web/issues/2259)) ([8e84d3e](https://github.com/regen-network/regen-web/commit/8e84d3ef34d2b33214338b3c34d0d618f5327332))

### Features

- add and switch accounts ([#2220](https://github.com/regen-network/regen-web/issues/2220)) ([508a8d9](https://github.com/regen-network/regen-web/commit/508a8d9aadebefe61af1a14ede7c0ad477b9f5b6))
- add buy button for Sharamentsa pilot ([05a8b02](https://github.com/regen-network/regen-web/commit/05a8b0217d6617552bff37720b0d72e7be553020))
- add email address and social login options to login popup ([#2172](https://github.com/regen-network/regen-web/issues/2172)) ([7640245](https://github.com/regen-network/regen-web/commit/7640245c6b18eda14e9557dc5a152c5eedfc4181))
- add email from settings for web3 account ([#2229](https://github.com/regen-network/regen-web/issues/2229)) ([c3b7aae](https://github.com/regen-network/regen-web/commit/c3b7aae82d8748740cfc0c43cbfb16a25fd2add9))
- add KeplrWalletConnectModal ([#2173](https://github.com/regen-network/regen-web/issues/2173)) ([a827db1](https://github.com/regen-network/regen-web/commit/a827db1dc3e3b8e004d96751c89e8f2609c219fc))
- add new post form ([#2251](https://github.com/regen-network/regen-web/issues/2251)) ([1890e12](https://github.com/regen-network/regen-web/commit/1890e12234a192fa420a4432cddb094ad114d277))
- add pinnedIds to useProjectsWithOrders ([#2191](https://github.com/regen-network/regen-web/issues/2191)) ([92d23c9](https://github.com/regen-network/regen-web/commit/92d23c97886ea7e3f541248f898c87b8743ecd17))
- add secondary button to EcologicalCreditCard ([#2237](https://github.com/regen-network/regen-web/issues/2237)) ([6966caa](https://github.com/regen-network/regen-web/commit/6966caafc22795e5588d0c28e725f954a0613766))
- add sitemap to www ([#2202](https://github.com/regen-network/regen-web/issues/2202)) ([3173a95](https://github.com/regen-network/regen-web/commit/3173a957f33fa75f22e33a6c5316ef2fdeda7d51))
- add timer to resend passcode action ([#2222](https://github.com/regen-network/regen-web/issues/2222)) ([83d2391](https://github.com/regen-network/regen-web/commit/83d2391c67a9f559751cc3841270ba0adb1b0156))
- adjust front-end based on web2 login server updates ([#2198](https://github.com/regen-network/regen-web/issues/2198)) ([03e65b6](https://github.com/regen-network/regen-web/commit/03e65b6244c24577443bf08a07995331ecd77df3))
- change schedule call link ([#2200](https://github.com/regen-network/regen-web/issues/2200)) ([d3f8572](https://github.com/regen-network/regen-web/commit/d3f8572c3ab732f4518946cd011c1a08ccf4b7a1))
- connect wallet to web2 account on action ([#2219](https://github.com/regen-network/regen-web/issues/2219)) ([06bffa7](https://github.com/regen-network/regen-web/commit/06bffa72b8c4a56d20707ac0a632765c9624ac81))
- connect/disconnect to/from google ([#2221](https://github.com/regen-network/regen-web/issues/2221)) ([fd541ad](https://github.com/regen-network/regen-web/commit/fd541ad533f1a5efe651f8adafe7326e380b7ab6))
- display credit class cards on account and profile ([#2181](https://github.com/regen-network/regen-web/issues/2181)) ([96d8025](https://github.com/regen-network/regen-web/commit/96d80257ff62addb476954676f28a82ddcb414fd))
- edit file form UI ([#2257](https://github.com/regen-network/regen-web/issues/2257)) ([6aea52d](https://github.com/regen-network/regen-web/commit/6aea52d392117935b506c169a0c663c4f27ae359))
- email confirmation code component ([#2189](https://github.com/regen-network/regen-web/issues/2189)) ([bd11cd9](https://github.com/regen-network/regen-web/commit/bd11cd99e5ca8b43932a612c10044707fb24d1b5))
- switch wallet warning modal ([#2227](https://github.com/regen-network/regen-web/issues/2227)) ([3935271](https://github.com/regen-network/regen-web/commit/393527106722148320048a9d85d13358afe4e2f6))
- update create/edit project forms to handle projects without credit class ([#2178](https://github.com/regen-network/regen-web/issues/2178)) ([4a731ed](https://github.com/regen-network/regen-web/commit/4a731ed3b506fef6d3f53ad3bee3d2e121308610))
- wire email confirmation code ([#2218](https://github.com/regen-network/regen-web/issues/2218)) ([e1f1135](https://github.com/regen-network/regen-web/commit/e1f1135cf8e19b8f548c08233198a6a5af7e054f))

# [1.15.0](https://github.com/regen-network/regen-web/compare/v1.14.1...v1.15.0) (2023-12-20)

### Features

- add buy button for Sharamentsa pilot ([a6953ff](https://github.com/regen-network/regen-web/commit/a6953ffad28e6336349471493e482f0e0bb0b8fd))

## [1.14.1](https://github.com/regen-network/regen-web/compare/v1.14.0...v1.14.1) (2023-11-13)

### Bug Fixes

- credit class buy button ([7a2d952](https://github.com/regen-network/regen-web/commit/7a2d95259adc38607ba911e312756ffa7b829359))

# [1.14.0](https://github.com/regen-network/regen-web/compare/v1.13.0...v1.14.0) (2023-10-23)

### Bug Fixes

- ecocredit table with ghost credits on first page ([#2176](https://github.com/regen-network/regen-web/issues/2176)) ([ae97495](https://github.com/regen-network/regen-web/commit/ae97495c5ed5d93e55110ce29aae734f70668b80))
- formatting for xsd:gYear rdf type ([#2185](https://github.com/regen-network/regen-web/issues/2185)) ([72492cc](https://github.com/regen-network/regen-web/commit/72492ccf8e05df7bb137013c62aeb8b1e8cea646))
- max button for create sell order ([#2184](https://github.com/regen-network/regen-web/issues/2184)) ([d8ab4f9](https://github.com/regen-network/regen-web/commit/d8ab4f9630a74f9e6c80b64e47677e7a574b218e))
- offchain project cards on /projects page ([#2165](https://github.com/regen-network/regen-web/issues/2165)) ([bba7669](https://github.com/regen-network/regen-web/commit/bba7669497dadadef8352d069e30b27de66e8b1a))
- project card title height ([#2163](https://github.com/regen-network/regen-web/issues/2163)) ([fb4db1e](https://github.com/regen-network/regen-web/commit/fb4db1e524c3ae2294fb8544e959b874a0e43870))
- refactor batches fetching ([#2152](https://github.com/regen-network/regen-web/issues/2152)) ([0d8b3de](https://github.com/regen-network/regen-web/commit/0d8b3defebe268b048268b94214db4af2a5a9d50))
- show only approved off chain projects on projects page ([#2150](https://github.com/regen-network/regen-web/issues/2150)) ([3908c61](https://github.com/regen-network/regen-web/commit/3908c61679dbbafc16de4a660fbeffcc4f80ddc8))
- use portfolio as profile index route ([#2162](https://github.com/regen-network/regen-web/issues/2162)) ([9eb3984](https://github.com/regen-network/regen-web/commit/9eb398433d708ff57263ffac198da7a76b99abd8))

### Features

- add complete tailwind color palette ([#2183](https://github.com/regen-network/regen-web/issues/2183)) ([8eac9b2](https://github.com/regen-network/regen-web/commit/8eac9b2fc52c09bcc1047534c0646ce4ff5256d6))
- add create project without credit class option ([#2170](https://github.com/regen-network/regen-web/issues/2170)) ([8799232](https://github.com/regen-network/regen-web/commit/87992323367b3ff8581c2924445e3b23d3eb0942))
- add dynamic certificate label and icon ([#2166](https://github.com/regen-network/regen-web/issues/2166)) ([eeb6a0b](https://github.com/regen-network/regen-web/commit/eeb6a0be61996e0031943a308348ed171a4720a6))
- add projects and batches to user account dropdown ([#2146](https://github.com/regen-network/regen-web/issues/2146)) ([b2ad8c9](https://github.com/regen-network/regen-web/commit/b2ad8c9a932eb6d3a7b0d1e4fdb0afd66c8f396c))
- add regenie chat bot ([#2186](https://github.com/regen-network/regen-web/issues/2186)) ([30cadd0](https://github.com/regen-network/regen-web/commit/30cadd019d76b94395d5aa2f4cc276c0a5a007e7))
- add user account settings page ([#2167](https://github.com/regen-network/regen-web/issues/2167)) ([f1a1d77](https://github.com/regen-network/regen-web/commit/f1a1d77055f3d63f79919badca3a09744feed943))
- add warning modal on profile edit ([#2144](https://github.com/regen-network/regen-web/issues/2144)) ([d4231d1](https://github.com/regen-network/regen-web/commit/d4231d1a5634cf042a202cb8e51ba38fcd8b9b16))
- display all tabs on public profile ([#2141](https://github.com/regen-network/regen-web/issues/2141)) ([cc03e5c](https://github.com/regen-network/regen-web/commit/cc03e5c5b79814953faec710cf65b925f357d70c))
- edit project slug ([#2164](https://github.com/regen-network/regen-web/issues/2164)) ([3f15421](https://github.com/regen-network/regen-web/commit/3f154210f2fa5c4f1b6f7a3544f3cdc8e138b377))
- update project page for off-chain projects ([#2153](https://github.com/regen-network/regen-web/issues/2153)) ([68421c8](https://github.com/regen-network/regen-web/commit/68421c8b7360079dcf15112b75e2c601baed3d15))

# [1.13.0](https://github.com/regen-network/regen-web/compare/v1.12.2...v1.13.0) (2023-09-27)

### Bug Fixes

- buy modal options trigger ([#2128](https://github.com/regen-network/regen-web/issues/2128)) ([b48bbf6](https://github.com/regen-network/regen-web/commit/b48bbf69a861a69bababeeddd20664c86e61fc00))
- disable default push with lerna bump ([#2105](https://github.com/regen-network/regen-web/issues/2105)) ([4ecc630](https://github.com/regen-network/regen-web/commit/4ecc6300d01ef7c8193c71e40faa771404645e1f))
- make sure project admin wallet id is always set ([#2109](https://github.com/regen-network/regen-web/issues/2109)) ([ba90c27](https://github.com/regen-network/regen-web/commit/ba90c276de31d0a6e1246a7d5ddf52c98c828b02))
- projects page reloading on buy ([#2103](https://github.com/regen-network/regen-web/issues/2103)) ([b8ca81d](https://github.com/regen-network/regen-web/commit/b8ca81d22189cd366dc425a7e62ae006ded7b608))
- run tsc at build time and fix ts errors ([#2104](https://github.com/regen-network/regen-web/issues/2104)) ([4cbad70](https://github.com/regen-network/regen-web/commit/4cbad701bbf070e8f226ddc51682856bd1a47ef7))
- update project metadata submit to account for [@context](https://github.com/context) overwrite ([#2110](https://github.com/regen-network/regen-web/issues/2110)) ([fdbdabb](https://github.com/regen-network/regen-web/commit/fdbdabb263cd8c5b3fa1027d4c7ab131a6f2b57b))
- update Storefront actions using isConnected state ([#2134](https://github.com/regen-network/regen-web/issues/2134)) ([1764093](https://github.com/regen-network/regen-web/commit/17640939b6b35d64f6e31d97ff4934d772a6842a))

### Features

- add faucet page ([#2092](https://github.com/regen-network/regen-web/issues/2092)) ([4690403](https://github.com/regen-network/regen-web/commit/4690403af2904da4f895ea15a0b5e78656323a4d))
- add off-chain projects to projects page ([#2101](https://github.com/regen-network/regen-web/issues/2101)) ([7f2ad07](https://github.com/regen-network/regen-web/commit/7f2ad07b4d3702ebd8ed96a3ddbafcea62b2b898))
- display user projects on public profile ([#2099](https://github.com/regen-network/regen-web/issues/2099)) ([d27746b](https://github.com/regen-network/regen-web/commit/d27746b66c3bf3f01062fb7fbb47a1f22f4b5669))
- edit profiles created with the Project Roles Form ([#2100](https://github.com/regen-network/regen-web/issues/2100)) ([f4687e7](https://github.com/regen-network/regen-web/commit/f4687e732f3a93c2f09163278bae1881e8fa2792))
- handle not found profile ([#2136](https://github.com/regen-network/regen-web/issues/2136)) ([dcc9565](https://github.com/regen-network/regen-web/commit/dcc9565480f9f6e4ce0eb2a5b8feccae9d37ce0d))
- migrate CreateSellOrderForm to react-hook-form ([#2132](https://github.com/regen-network/regen-web/issues/2132)) ([95ac829](https://github.com/regen-network/regen-web/commit/95ac829804b3ac65b634f865bd5d3b41b5c7bbd9))
- open project page to off-chain projects ([#2130](https://github.com/regen-network/regen-web/issues/2130)) ([a71f666](https://github.com/regen-network/regen-web/commit/a71f666d30f48c8937e01eabb98518adeee72323))
- refactor denom handling and add documentation ([#2111](https://github.com/regen-network/regen-web/issues/2111)) ([fb71068](https://github.com/regen-network/regen-web/commit/fb710681ae259d7714ee2d34468c26f01287cb28))
- share profile link ([#2108](https://github.com/regen-network/regen-web/issues/2108)) ([61b0d11](https://github.com/regen-network/regen-web/commit/61b0d11db561d6181654b0fccecd457564f85b23))
- update batches fetching ([#2121](https://github.com/regen-network/regen-web/issues/2121)) ([c6df671](https://github.com/regen-network/regen-web/commit/c6df671f4972cd715b85815cebb3549a1ec69f90))
- use resized image on profile and gallery ([#2106](https://github.com/regen-network/regen-web/issues/2106)) ([448db6f](https://github.com/regen-network/regen-web/commit/448db6fcdb42dfdf721620879509f1ec37f582ce))

## [1.12.2](https://github.com/regen-network/regen-web/compare/v1.12.1...v1.12.2) (2023-09-21)

### Bug Fixes

- display error banner ([2b60580](https://github.com/regen-network/regen-web/commit/2b60580226b412cea478b563be383d2c60115034))
- use existing env ([4513a07](https://github.com/regen-network/regen-web/commit/4513a0725d142eab384a4528f54e0aeafad6bb07))
- website contact form ([649528b](https://github.com/regen-network/regen-web/commit/649528b89d0c25047c8c5424b9c78d7f0132950e))

## [1.12.1](https://github.com/regen-network/regen-web/compare/v1.12.0...v1.12.1) (2023-09-20)

### Bug Fixes

- featured projetcs card link ([b1a4359](https://github.com/regen-network/regen-web/commit/b1a4359aa62743c2d81009770673d7e4b41492ab))

# [1.12.0](https://github.com/regen-network/regen-web/compare/v1.11.0...v1.12.0) (2023-09-19)

### Bug Fixes

- A user should be able to add/update a project created outside the app ([#2060](https://github.com/regen-network/regen-web/issues/2060)) ([cb97a1e](https://github.com/regen-network/regen-web/commit/cb97a1e0ac45d6ca27916178d0b2614475372779))
- add missing not found page ([#2032](https://github.com/regen-network/regen-web/issues/2032)) ([7899354](https://github.com/regen-network/regen-web/commit/78993546c22b633e787b4902d548e156ee2e8557))
- clear cache for getProjectById after select credit class step ([#2062](https://github.com/regen-network/regen-web/issues/2062)) ([140409f](https://github.com/regen-network/regen-web/commit/140409f282601652ff9b0754182ac860ec867926))
- entities spacing and refactor with Stakeholders component ([#2070](https://github.com/regen-network/regen-web/issues/2070)) ([ac52d2f](https://github.com/regen-network/regen-web/commit/ac52d2f5b86f3ead0c2e9ece50ffbf3c6851f9f9))
- handle projects with invalide medata ([#2031](https://github.com/regen-network/regen-web/issues/2031)) ([58c5a92](https://github.com/regen-network/regen-web/commit/58c5a92d346f3c156550a9977630b900242d10df))
- handle save and exit in creation form ([#2078](https://github.com/regen-network/regen-web/issues/2078)) ([1e4a966](https://github.com/regen-network/regen-web/commit/1e4a966061a6cbbca5d0cbe040edfda7d0932451))
- key in activity table ([#2095](https://github.com/regen-network/regen-web/issues/2095)) ([b53941f](https://github.com/regen-network/regen-web/commit/b53941f27cd6c94cfb4d25adc60bb9abf9039d64))
- privacy and terms pages ([#2096](https://github.com/regen-network/regen-web/issues/2096)) ([fb4a4e7](https://github.com/regen-network/regen-web/commit/fb4a4e7765eef2fd878da3c6bf511bde082c6737))
- project card blinking ([#2088](https://github.com/regen-network/regen-web/issues/2088)) ([f6666ad](https://github.com/regen-network/regen-web/commit/f6666ad77dbc8ed3eef09df1c74caf4f0d2377a6))
- project cards loading ([#2079](https://github.com/regen-network/regen-web/issues/2079)) ([57ff309](https://github.com/regen-network/regen-web/commit/57ff309267f772659687e41286b53bd988bfc075))
- Project creation metadata wording ([#2059](https://github.com/regen-network/regen-web/issues/2059)) ([64c2936](https://github.com/regen-network/regen-web/commit/64c2936b339cb2e89ce6bd03e3a3c96b395ad0dc))
- project edit bg color and form border color and registry header borderBottom ([#2048](https://github.com/regen-network/regen-web/issues/2048)) ([e23f66c](https://github.com/regen-network/regen-web/commit/e23f66ce19b4f32c1300e1e27e5dd8125b44654d))
- react-player issue ([#2056](https://github.com/regen-network/regen-web/issues/2056)) ([49611f6](https://github.com/regen-network/regen-web/commit/49611f61939cfc5ad3a405ffa3dffe547f4042a3))
- redirect for nct page ([#2063](https://github.com/regen-network/regen-web/issues/2063)) ([760cf2b](https://github.com/regen-network/regen-web/commit/760cf2b702fd3b90be114f7b0a3ff5c9a4ffe787))
- redirect onchain project to edit flow ([#2050](https://github.com/regen-network/regen-web/issues/2050)) ([fe5d213](https://github.com/regen-network/regen-web/commit/fe5d213e6a9fd1eaa4d37bf7b1e310316cb772b6))
- spacing credit class + handle empty sections ([#2028](https://github.com/regen-network/regen-web/issues/2028)) ([bac0a0c](https://github.com/regen-network/regen-web/commit/bac0a0c003a0b55c7afa76647fe77e4d33a0d779))
- storybook local environment ([#2038](https://github.com/regen-network/regen-web/issues/2038)) ([7d46d23](https://github.com/regen-network/regen-web/commit/7d46d232d0b80e4c2dd04f53c65f77272df574b5))
- trigger form validation on preview photo upload ([#2069](https://github.com/regen-network/regen-web/issues/2069)) ([bb2faff](https://github.com/regen-network/regen-web/commit/bb2faff59bcefb3e9c8c63505b836c413edbd6cb))
- unable to load project with initial metadata ([#2043](https://github.com/regen-network/regen-web/issues/2043)) ([2ff7495](https://github.com/regen-network/regen-web/commit/2ff749506db314c910e7732a75f80e142568dafc))
- unhandled https require ([#2066](https://github.com/regen-network/regen-web/issues/2066)) ([b63b52d](https://github.com/regen-network/regen-web/commit/b63b52dba1de1242c17d86094151d45795e18aca))
- update offchainProject props in ChooseCreditClass ([#2091](https://github.com/regen-network/regen-web/issues/2091)) ([424be8d](https://github.com/regen-network/regen-web/commit/424be8d6605db3284622f59e65eb9aeef65f605a))
- use uppercase for avg price label ([#2030](https://github.com/regen-network/regen-web/issues/2030)) ([95560a4](https://github.com/regen-network/regen-web/commit/95560a4ef1b538c754f0d4ff8db8713ea0281e51))
- yarn lock ([#2058](https://github.com/regen-network/regen-web/issues/2058)) ([9c0960b](https://github.com/regen-network/regen-web/commit/9c0960ba06b63d8810adc7d89126bd8db3aa9806))

### Features

- add credit class filter ([#1971](https://github.com/regen-network/regen-web/issues/1971)) ([b855844](https://github.com/regen-network/regen-web/commit/b85584497551f63f5ad4f2d91913136dbedcddda))
- add jurisdiction fallback ([#2033](https://github.com/regen-network/regen-web/issues/2033)) ([7b5e232](https://github.com/regen-network/regen-web/commit/7b5e232a1868f74d81e3db3f094f45746059d697))
- add percentage on project creation ([#2082](https://github.com/regen-network/regen-web/issues/2082)) ([4d78142](https://github.com/regen-network/regen-web/commit/4d78142ee4725a61bd1335165a591441ed2678dc))
- add program registry to cards ([#2015](https://github.com/regen-network/regen-web/issues/2015)) ([25aca9d](https://github.com/regen-network/regen-web/commit/25aca9dd3a0c03b92fe5b1bad50a1da43b796364))
- add project impact description ([#2067](https://github.com/regen-network/regen-web/issues/2067)) ([71ec31b](https://github.com/regen-network/regen-web/commit/71ec31bf0c0c353e76f340e9f3b49e8ebf16206b))
- Add support for measured/project co-benefits and use default impact image ([#2022](https://github.com/regen-network/regen-web/issues/2022)) ([ba6a057](https://github.com/regen-network/regen-web/commit/ba6a057be382f30212c60f78bb173e93e47a22f4))
- add tracking events for filterPermissionlessCredits and filterCreditClass ([#2065](https://github.com/regen-network/regen-web/issues/2065)) ([17807da](https://github.com/regen-network/regen-web/commit/17807da1045b4f40ce993a2559cc4b9a219f9033))
- adjust spacing project page ([#2027](https://github.com/regen-network/regen-web/issues/2027)) ([bfc4b8a](https://github.com/regen-network/regen-web/commit/bfc4b8a446eb26ea6f01af4cdf5505d5411f967d))
- change footer community link ([#2051](https://github.com/regen-network/regen-web/issues/2051)) ([a741f90](https://github.com/regen-network/regen-web/commit/a741f9059bdcf3f8bf72c3eca16355937108fbb1))
- complete project form migration ([#2055](https://github.com/regen-network/regen-web/issues/2055)) ([75cebea](https://github.com/regen-network/regen-web/commit/75cebea5684d6ab6b2ac0ce311e1cbe70bfdd472))
- credit classes issuers perf ([#2049](https://github.com/regen-network/regen-web/issues/2049)) ([76e8842](https://github.com/regen-network/regen-web/commit/76e8842bbb59196c054383c1a08c35f82aee3a16))
- display community projects on credit class page ([#2044](https://github.com/regen-network/regen-web/issues/2044)) ([0c604d1](https://github.com/regen-network/regen-web/commit/0c604d1ba95c26e18e6c87c17ac4e04293675ce3))
- Edit project admin from the Roles edit form ([#2054](https://github.com/regen-network/regen-web/issues/2054)) ([aabf541](https://github.com/regen-network/regen-web/commit/aabf5412a826ad49a1ff4f428b5dcf8f9594cee1))
- handle profile without address ([#2086](https://github.com/regen-network/regen-web/issues/2086)) ([10582f3](https://github.com/regen-network/regen-web/commit/10582f37319d4df8dae98cb6cd3372e0a4589413))
- move buyers page www ([#2026](https://github.com/regen-network/regen-web/issues/2026)) ([b77d538](https://github.com/regen-network/regen-web/commit/b77d538425338125c7e9fac31341ffe974de500a))
- project credit batches perf ([#2041](https://github.com/regen-network/regen-web/issues/2041)) ([d62f8a9](https://github.com/regen-network/regen-web/commit/d62f8a956fc91543b89b6eef3e3cc5d405ea31c2))
- save project creation current step in local storage ([#2080](https://github.com/regen-network/regen-web/issues/2080)) ([458d80d](https://github.com/regen-network/regen-web/commit/458d80d5e3c6c0896e3d5f3b9b561ce0fed7dfb8))
- stack credit class card items ([#2029](https://github.com/regen-network/regen-web/issues/2029)) ([00c8590](https://github.com/regen-network/regen-web/commit/00c859059648f54214f1784e61bdcb15515c4082))
- use indexer for activity page ([#2018](https://github.com/regen-network/regen-web/issues/2018)) ([6c49ed8](https://github.com/regen-network/regen-web/commit/6c49ed81b181a5c8a0f1bf71f4537c8e87f5016a))

### Reverts

- Revert "fix: yarn lock (#2058)" (#2064) ([aeea04a](https://github.com/regen-network/regen-web/commit/aeea04ad07d3e0111041de5ff929088a137c2b5f)), closes [#2058](https://github.com/regen-network/regen-web/issues/2058) [#2064](https://github.com/regen-network/regen-web/issues/2064)

# [1.11.0](https://github.com/regen-network/regen-web/compare/v1.10.0...v1.11.0) (2023-08-09)

### Bug Fixes

- add redirect for /team to homepage ([#2012](https://github.com/regen-network/regen-web/issues/2012)) ([7d0d9ca](https://github.com/regen-network/regen-web/commit/7d0d9cae7a7a93d0bcc6cc76276b44574836ae53))
- batch balances which didn't always correspond to batches on portfolio ecocredits table ([#1979](https://github.com/regen-network/regen-web/issues/1979)) ([1e4319f](https://github.com/regen-network/regen-web/commit/1e4319f0492134c2c873c016211258519868499e))
- calculate median using cumulative quantity ([#1998](https://github.com/regen-network/regen-web/issues/1998)) ([5b5fba5](https://github.com/regen-network/regen-web/commit/5b5fba5e78100fab760786da6f214d6922d4eb13))
- credit class admin link on credit class page ([#1986](https://github.com/regen-network/regen-web/issues/1986)) ([2e237bf](https://github.com/regen-network/regen-web/commit/2e237bfde85048f2c260ce24582453e35bbc024b))
- Do not display project forms if trying to access them for a project that does not exist or not admin of ([#1984](https://github.com/regen-network/regen-web/issues/1984)) ([6ad1bbe](https://github.com/regen-network/regen-web/commit/6ad1bbe9cf7cf4a687e8567bd79b38ecd4a1eda5))
- first project card spacing, title and icon ([#1991](https://github.com/regen-network/regen-web/issues/1991)) ([08267fc](https://github.com/regen-network/regen-web/commit/08267fc89bab8bc24ea9dcf2ab5a1ce1b92b60dc))
- fix registry and guide links ([#2017](https://github.com/regen-network/regen-web/issues/2017)) ([e11c5b4](https://github.com/regen-network/regen-web/commit/e11c5b4c9e92fa81a4ddca3e95755df9e7c6eb41))
- ImpactTags width on project page ([#1993](https://github.com/regen-network/regen-web/issues/1993)) ([27ad43d](https://github.com/regen-network/regen-web/commit/27ad43d4ecdde978fa812212aec7f2852e9d4e09))
- incorrect font for project stakeholders ([#2001](https://github.com/regen-network/regen-web/issues/2001)) ([a722a4e](https://github.com/regen-network/regen-web/commit/a722a4ea27a629e6da9fbf0644449e46dfa772ba))
- only display classes that the user is an issuer for on ChooseCreditClass ([#1987](https://github.com/regen-network/regen-web/issues/1987)) ([5dc1d69](https://github.com/regen-network/regen-web/commit/5dc1d6982d90242c797b61413f60687c843eec05))
- project certification and ratings title ([#1999](https://github.com/regen-network/regen-web/issues/1999)) ([39157ad](https://github.com/regen-network/regen-web/commit/39157ad72e4dedb53e2ff0e5924e46c7c1d83e44))
- remove input props and add validation ([#1996](https://github.com/regen-network/regen-web/issues/1996)) ([ff40539](https://github.com/regen-network/regen-web/commit/ff40539bc364c0b816970a0dcb8e48575c6caa05))
- remove walletConnect from params in useAddAddress ([#1990](https://github.com/regen-network/regen-web/issues/1990)) ([6dd3a7c](https://github.com/regen-network/regen-web/commit/6dd3a7c85c15eaa03822479e03d13c678665c6a0))
- Swap out icons on profile tabs, in user "..." menus, and "not found" icons ([#2005](https://github.com/regen-network/regen-web/issues/2005)) ([e9c9017](https://github.com/regen-network/regen-web/commit/e9c901700b8d47f349f6f6a66606292aa18641ab))
- truncate function ([#1994](https://github.com/regen-network/regen-web/issues/1994)) ([72a2eb5](https://github.com/regen-network/regen-web/commit/72a2eb57237d33239fa204bfe39f1a01e6633284))
- yarn format-and-fix to ignore generated code ([#2011](https://github.com/regen-network/regen-web/issues/2011)) ([1610102](https://github.com/regen-network/regen-web/commit/1610102e162172d91608952ff4e54be06878cd73))

### Features

- add credit class details section with credibility cards ([#1970](https://github.com/regen-network/regen-web/issues/1970)) ([188564a](https://github.com/regen-network/regen-web/commit/188564a3afdeb051f0e214a50758e961dd2e49f9))
- add new website GA4 tag ([#2006](https://github.com/regen-network/regen-web/issues/2006)) ([900219c](https://github.com/regen-network/regen-web/commit/900219ccb3e48575756eaf6d7befdc1c58a298d3))
- Change project titles on project cards so that they have two lines ([#2014](https://github.com/regen-network/regen-web/issues/2014)) ([7a15d93](https://github.com/regen-network/regen-web/commit/7a15d9302d04786f9ee83229fd58ad2befd1c591))
- credit class issuance and info table ([#1985](https://github.com/regen-network/regen-web/issues/1985)) ([6b16b3d](https://github.com/regen-network/regen-web/commit/6b16b3d6aef0d8736229fd14771353a5377b6943))
- Credit Class Page "Additional Info" improvements ([#1980](https://github.com/regen-network/regen-web/issues/1980)) ([26ccc7c](https://github.com/regen-network/regen-web/commit/26ccc7c6a72aff92a8b89a25bd9614b3955b74bf))
- use default class image ([#2004](https://github.com/regen-network/regen-web/issues/2004)) ([056c215](https://github.com/regen-network/regen-web/commit/056c21555559b9eedc8d4acfa85e4db56cc57e3a))

# [1.10.0](https://github.com/regen-network/regen-web/compare/v1.9.0...v1.10.0) (2023-07-20)

### Bug Fixes

- upgrade to wallet connect v2 using [@cosmos-kit](https://github.com/cosmos-kit) ([#1976](https://github.com/regen-network/regen-web/issues/1976)) ([168875e](https://github.com/regen-network/regen-web/commit/168875ebc8bbacba872a99b7e183dff9f3f48516))

### Features

- add ecosystem and eligible activity tags to credit class page ([#1965](https://github.com/regen-network/regen-web/issues/1965)) ([2ab0796](https://github.com/regen-network/regen-web/commit/2ab07967479977f60feb82b2468f8a5e6de6552b))
- update credit class page ([#1968](https://github.com/regen-network/regen-web/issues/1968)) ([012a4b1](https://github.com/regen-network/regen-web/commit/012a4b1749612e2b86619e882c25990af8b72f5a))

# [1.9.0](https://github.com/regen-network/regen-web/compare/v1.8.2...v1.9.0) (2023-07-11)

### Bug Fixes

- rename "credit generation method" to "offset generation method" ([#1959](https://github.com/regen-network/regen-web/issues/1959)) ([b4fe55a](https://github.com/regen-network/regen-web/commit/b4fe55aabcb8550c49c8b467b219f3dcac76f71e))

### Features

- ecosystem activity tags project page ([#1936](https://github.com/regen-network/regen-web/issues/1936)) ([f3ea811](https://github.com/regen-network/regen-web/commit/f3ea811c0241c9c820de8bf321ae6ae5a99aacd5))
- add avg median price on project and credit class pages ([#1939](https://github.com/regen-network/regen-web/issues/1939)) ([88b31d1](https://github.com/regen-network/regen-web/commit/88b31d1eeca46bb79a60d81a8205d5402ef8e999))
- add certifications and ratings ([#1942](https://github.com/regen-network/regen-web/issues/1942)) ([5914dd2](https://github.com/regen-network/regen-web/commit/5914dd21b4be3b1d991b9e08d91f2ff370696306))
- add community projects filter ([#1934](https://github.com/regen-network/regen-web/issues/1934)) ([cb8cf72](https://github.com/regen-network/regen-web/commit/cb8cf724079911587067be354bc6ee630829c2cc))
- add infos credit class card ([#1928](https://github.com/regen-network/regen-web/issues/1928)) ([188158a](https://github.com/regen-network/regen-web/commit/188158a005863102ef4ff89236e5d3ae51de1f0a))
- add support for unknown metadata fields ([#1954](https://github.com/regen-network/regen-web/issues/1954)) ([fd51fcd](https://github.com/regen-network/regen-web/commit/fd51fcda4e97c1b3c7fb916225b2b6f1fa244005))
- credit class page impact entities ([#1945](https://github.com/regen-network/regen-web/issues/1945)) ([efce8ae](https://github.com/regen-network/regen-web/commit/efce8aea67a6ad6de87c9b241ffd3af20bb20b4d))
- disable OTC flow for community credits ([#1932](https://github.com/regen-network/regen-web/issues/1932)) ([24640c5](https://github.com/regen-network/regen-web/commit/24640c570807863c3a352e2ac45abe241c2d5440))
- Fallback to data module resolvers from regen-ledger for fetching metadata ([#1931](https://github.com/regen-network/regen-web/issues/1931)) ([4c6164d](https://github.com/regen-network/regen-web/commit/4c6164d59d832aa0c7ef5a1e55986d98fd42527f))
- filter community projects ([#1933](https://github.com/regen-network/regen-web/issues/1933)) ([e9443bb](https://github.com/regen-network/regen-web/commit/e9443bb754736388901129fb6801bab7f0069a82))
- move additional info section to table ([#1937](https://github.com/regen-network/regen-web/issues/1937)) ([d7647f0](https://github.com/regen-network/regen-web/commit/d7647f0506675d27b808f625bff6dedd87430005))
- move impact cards to top right and entities down to the project details section on project pages ([#1940](https://github.com/regen-network/regen-web/issues/1940)) ([616f02e](https://github.com/regen-network/regen-web/commit/616f02ebf839cf590c22c6811bcb5f51c638bc5e))
- OTC module on project page ([#1938](https://github.com/regen-network/regen-web/issues/1938)) ([971e353](https://github.com/regen-network/regen-web/commit/971e353bf6663c9d4a3d65980f60716a2c0cf045))
- truncate credit class card to 3 lines ([#1943](https://github.com/regen-network/regen-web/issues/1943)) ([7377d93](https://github.com/regen-network/regen-web/commit/7377d93d2a4bc81de1e6ac4123ce0688215049af))
- update project roles form to use profiles ([#1918](https://github.com/regen-network/regen-web/issues/1918)) ([f919e8b](https://github.com/regen-network/regen-web/commit/f919e8b88ac6bdca77f0c4ab47c30659f9be7890)), closes [#1920](https://github.com/regen-network/regen-web/issues/1920)
- use credit class metadata in addition to sanity credit class data ([#1935](https://github.com/regen-network/regen-web/issues/1935)) ([23970bd](https://github.com/regen-network/regen-web/commit/23970bd551d361ee1397fb69badb3774efe2921b))
- wire certificate table and page ([#1953](https://github.com/regen-network/regen-web/issues/1953)) ([afdc939](https://github.com/regen-network/regen-web/commit/afdc939f0288a53f39f8ebe8fe5e2cf659de170d))

## [1.8.2](https://github.com/regen-network/regen-web/compare/v1.8.1...v1.8.2) (2023-07-06)

### Bug Fixes

- encode project media uris ([5081e62](https://github.com/regen-network/regen-web/commit/5081e62a9126b05c36c3772b78b3ffe63c0c972c))
- only show project story media if url ([96c2e37](https://github.com/regen-network/regen-web/commit/96c2e374857dcb46f8412a2c21a019a6ea9fcad7))
- use quotes in image background url ([530d33a](https://github.com/regen-network/regen-web/commit/530d33ace58fe399b8a1bc8f9aabfbaa565815f0))

## [1.8.1](https://github.com/regen-network/regen-web/compare/v1.8.0...v1.8.1) (2023-06-29)

### Bug Fixes

- add missing document link ([4916ca1](https://github.com/regen-network/regen-web/commit/4916ca1858b197828f5ba46910dacff263887b01))
- use optinal chaining for url ([3f8e28a](https://github.com/regen-network/regen-web/commit/3f8e28aee3882b56be1da7ddceaeae5fa4f765b7))

# [1.8.0](https://github.com/regen-network/regen-web/compare/v1.7.0...v1.8.0) (2023-06-13)

### Bug Fixes

- default org icons not showing ([099efc0](https://github.com/regen-network/regen-web/commit/099efc0fee629213f83d8233ef7a39cfb50a9d90))
- handle case where party info comes from DB ([b010909](https://github.com/regen-network/regen-web/commit/b010909978ffa0513e43b4377895d8fe201e8f36))
- link to portfolio for project admin ([9868635](https://github.com/regen-network/regen-web/commit/9868635b6dfba64ecabf68c435d3865f2e87a935))
- menu dropdown that do not close properly ([#1912](https://github.com/regen-network/regen-web/issues/1912)) ([26492f2](https://github.com/regen-network/regen-web/commit/26492f29625cac4ec3e5e3069d5c0177d693e973))
- remove hidden rows from page count ([#1906](https://github.com/regen-network/regen-web/issues/1906)) ([46fa9c8](https://github.com/regen-network/regen-web/commit/46fa9c819eac99de5be0e43e7e6f9b7a76f5dac6))
- show newly created projected directly ([#1909](https://github.com/regen-network/regen-web/issues/1909)) ([b8c9113](https://github.com/regen-network/regen-web/commit/b8c911309e895049aea4e453e3321f4bcf8f0eef))

### Features

- add address to account ([#1896](https://github.com/regen-network/regen-web/issues/1896)) ([8da6e3b](https://github.com/regen-network/regen-web/commit/8da6e3b5755f92be5941ed49b6d6a5897c8cbbd9))
- add certificate table and page ([#1919](https://github.com/regen-network/regen-web/issues/1919)) ([02cf959](https://github.com/regen-network/regen-web/commit/02cf959cec1bb50501617e48795f985aa14303b6))
- add profile switch warning modal ([#1916](https://github.com/regen-network/regen-web/issues/1916)) ([79bcae6](https://github.com/regen-network/regen-web/commit/79bcae6361e89cf556604c50df7011ce7a37e818))
- add verifier to project page ([#1915](https://github.com/regen-network/regen-web/issues/1915)) ([a015e27](https://github.com/regen-network/regen-web/commit/a015e27916fb939a1b222539cc4a28d1a24dcd6b))
- hide create credit class button ([#1927](https://github.com/regen-network/regen-web/issues/1927)) ([69d9fe8](https://github.com/regen-network/regen-web/commit/69d9fe888b5349be604470b83a3b5edf9416e5ea))
- project details section ([#1901](https://github.com/regen-network/regen-web/issues/1901)) ([05d3aed](https://github.com/regen-network/regen-web/commit/05d3aedb7a998d175072818a9491865051d58334))
- quote buyers page ([#1923](https://github.com/regen-network/regen-web/issues/1923)) ([6228e78](https://github.com/regen-network/regen-web/commit/6228e7836e7d020b24e8f188e2f3125f96796f7f))
- regen marketplace image ([#1907](https://github.com/regen-network/regen-web/issues/1907)) ([7b0a764](https://github.com/regen-network/regen-web/commit/7b0a7640b9bf14cefbe3af3d6f53d31f8557a958))
- show proper default image from metadata depending on profile type ([60b3243](https://github.com/regen-network/regen-web/commit/60b3243006d2310ee0c3f4c26741145f122ab791))
- update project review ([#1905](https://github.com/regen-network/regen-web/issues/1905)) ([40ebacb](https://github.com/regen-network/regen-web/commit/40ebacb0adb94cbf10975038a08cc14bed82b6fc))
- update resources page ([#1925](https://github.com/regen-network/regen-web/issues/1925)) ([7fe9601](https://github.com/regen-network/regen-web/commit/7fe9601723e0920d1ece0cd389ac7969bbaef187))
- use dark topographic section ([#1917](https://github.com/regen-network/regen-web/issues/1917)) ([defc080](https://github.com/regen-network/regen-web/commit/defc0803f6ecef9471d768dcf44976807ba520e0))
- web-www NextJS migration ([#1889](https://github.com/regen-network/regen-web/issues/1889)) ([95cb95f](https://github.com/regen-network/regen-web/commit/95cb95f12fe48671717d355b5f423ab71ccc2b23))

# [1.7.0](https://github.com/regen-network/regen-web/compare/v1.6.0...v1.7.0) (2023-06-06)

### Bug Fixes

- use base denom as fallback ([6b1fcfb](https://github.com/regen-network/regen-web/commit/6b1fcfb7b87c1b84c4a3a32e832b3cbcbf34e3a7))

### Features

- handle EVMOS denom ([cd03f1e](https://github.com/regen-network/regen-web/commit/cd03f1ef7bd231c1c2cf0883869d4ffca7dcc5f6))
- update base denom ([2396be7](https://github.com/regen-network/regen-web/commit/2396be759eb77d16a59d6790ff0a02aad5c2f87d))

# [1.6.0](https://github.com/regen-network/regen-web/compare/v1.5.2...v1.6.0) (2023-05-17)

### Bug Fixes

- default org icons not showing ([8fd1c98](https://github.com/regen-network/regen-web/commit/8fd1c98079ca2b0704a0d33ca2a57957e3e330ca))
- handle case where party info comes from DB ([c4e264d](https://github.com/regen-network/regen-web/commit/c4e264d764543fc1bddabb174f13f95f432dd140))
- link to portfolio for project admin ([4f45b19](https://github.com/regen-network/regen-web/commit/4f45b197ff48e6ec80eda434649add77a2e3df76))

### Features

- show proper default image from metadata depending on profile type ([a642054](https://github.com/regen-network/regen-web/commit/a642054c206de78efa09cc0485fe4fe4700539fc))

## [1.5.2](https://github.com/regen-network/regen-web/compare/v1.5.1...v1.5.2) (2023-05-17)

### Bug Fixes

- project card on credit class page ([3c20301](https://github.com/regen-network/regen-web/commit/3c20301535093f94d5e5d0d05a02a5abf24a9f3e))

## [1.5.1](https://github.com/regen-network/regen-web/compare/v1.5.0...v1.5.1) (2023-05-10)

### Bug Fixes

- missing images on EcologicalCreditCard ([94e58ab](https://github.com/regen-network/regen-web/commit/94e58ab5502898846bd96e4d8e5936aab3baf1e6))

# [1.5.0](https://github.com/regen-network/regen-web/compare/v1.4.6...v1.5.0) (2023-05-09)

### Bug Fixes

- display project tabs if there are documents or batches ([#1893](https://github.com/regen-network/regen-web/issues/1893)) ([7d091c2](https://github.com/regen-network/regen-web/commit/7d091c21944a6bbb37b1a3ef61cc4cfa112fb91c))

### Features

- add gallery project pages ([#1840](https://github.com/regen-network/regen-web/issues/1840)) ([5766cb7](https://github.com/regen-network/regen-web/commit/5766cb7e2b1d91eb8193e5373adc611eda5f8b5e))
- add SDGs to impact cards ([#1846](https://github.com/regen-network/regen-web/issues/1846)) ([36cab24](https://github.com/regen-network/regen-web/commit/36cab2426c2b2653a090a1758ab684c6a70ae8fe))
- add story section to project pages ([#1869](https://github.com/regen-network/regen-web/issues/1869)) ([1f59b4a](https://github.com/regen-network/regen-web/commit/1f59b4ad8898ff9feeaa68eddf0c840290a7ef1d))
- documentation table project page ([#1875](https://github.com/regen-network/regen-web/issues/1875)) ([f30ac9d](https://github.com/regen-network/regen-web/commit/f30ac9d83d6e0b70a91fb050b46f697533a42647))
- hide old gallery photos ([#1870](https://github.com/regen-network/regen-web/issues/1870)) ([084516d](https://github.com/regen-network/regen-web/commit/084516d556ffbc46af6831c5a141385d189ec8a5))
- link project page admin to profile ([#1886](https://github.com/regen-network/regen-web/issues/1886)) ([7c5bb92](https://github.com/regen-network/regen-web/commit/7c5bb92e1e4b6c620a974f3eafece77c55d81584))
- tracking for buyScheduleCall and buyKeplr events ([#1868](https://github.com/regen-network/regen-web/issues/1868)) ([14f569b](https://github.com/regen-network/regen-web/commit/14f569bcfb1f1411c36119f97c93a9fac84ba43f))
- Update description form to include story fields ([#1880](https://github.com/regen-network/regen-web/issues/1880)) ([81ec839](https://github.com/regen-network/regen-web/commit/81ec83991bc59fd84e2860208c3ae73c64a5324a))
- update media form for gallery photos ([#1884](https://github.com/regen-network/regen-web/issues/1884)) ([4f99beb](https://github.com/regen-network/regen-web/commit/4f99beb6c1776e98518cb85f6ad861c0fda66f1e)), closes [#1888](https://github.com/regen-network/regen-web/issues/1888)

### Performance Improvements

- NextJS POC ([#1867](https://github.com/regen-network/regen-web/issues/1867)) ([9a46fad](https://github.com/regen-network/regen-web/commit/9a46fadaf56d5afaceca3f7b89f41c955f4a3475))

## [1.4.6](https://github.com/regen-network/regen-web/compare/v1.4.5...v1.4.6) (2023-04-26)

### Bug Fixes

- set keplr mobile web on connectWallet for autoconnect ([149c347](https://github.com/regen-network/regen-web/commit/149c347cebb13620f58d0b007a4b525dcf49b812))

## [1.4.5](https://github.com/regen-network/regen-web/compare/v1.4.4...v1.4.5) (2023-04-26)

### Bug Fixes

- login on keplr mobile ([5d73d4d](https://github.com/regen-network/regen-web/commit/5d73d4d3634e92d06442bb07587625d04a278a00))

## [1.4.4](https://github.com/regen-network/regen-web/compare/v1.4.3...v1.4.4) (2023-04-20)

### Bug Fixes

- close buy modal on tx rejection ([e4bd62f](https://github.com/regen-network/regen-web/commit/e4bd62f1f8cee141392ad1e38685d31abe80ee61))
- close buy modal on tx rejection for BuySellOrderFlow ([81f3def](https://github.com/regen-network/regen-web/commit/81f3def8ea6c45e1cdbb8c3996423fae659e6976))
- csrf party requests ([f329d92](https://github.com/regen-network/regen-web/commit/f329d9211c77625aabffae481faa15bcddbad688))
- immer issue on tx rejection ([e711595](https://github.com/regen-network/regen-web/commit/e711595ddc40cc519c30709a5b9e98bb04f28c8d))

## [1.4.3](https://github.com/regen-network/regen-web/compare/v1.4.2...v1.4.3) (2023-04-14)

**Note:** Version bump only for package regen-web

## [1.4.2](https://github.com/regen-network/regen-web/compare/v1.4.1...v1.4.2) (2023-04-11)

### Bug Fixes

- edit user profile on first connection ([d4b830b](https://github.com/regen-network/regen-web/commit/d4b830bbcc827fe6a61eb7ba9888421a1697b592))

## [1.4.1](https://github.com/regen-network/regen-web/compare/v1.4.0...v1.4.1) (2023-04-06)

### Bug Fixes

- remove profile header and account from public profile ([d01925f](https://github.com/regen-network/regen-web/commit/d01925f1d2ddd1998bdd17ed1e301e08670b53f1))

# [1.4.0](https://github.com/regen-network/regen-web/compare/v1.3.0...v1.4.0) (2023-04-06)

### Bug Fixes

- apollo init race condition ([68517bd](https://github.com/regen-network/regen-web/commit/68517bd7c29827c62468ba98eebcc377a5a3b509))
- remove account id check in profile edit ([51a0345](https://github.com/regen-network/regen-web/commit/51a03457dd709e21de469769352f237ee52360d0))
- use address from route param ([dd017ec](https://github.com/regen-network/regen-web/commit/dd017ec36890a786445ec0a4b2bb1c6d7297ecaa))

### Features

- add profile header to public profile ([ddfac4d](https://github.com/regen-network/regen-web/commit/ddfac4d9a929c7c1c81125daa670303a216561f8))

# [1.3.0](https://github.com/regen-network/regen-web/compare/v1.2.3...v1.3.0) (2023-04-05)

### Bug Fixes

- basket fractional balance ([#1852](https://github.com/regen-network/regen-web/issues/1852)) ([6b1a982](https://github.com/regen-network/regen-web/commit/6b1a9829d3d0736a300838eab9c3475e658eb531))
- display toucan vintage token id even when no toucanURI ([#1854](https://github.com/regen-network/regen-web/issues/1854)) ([2cada01](https://github.com/regen-network/regen-web/commit/2cada01d0185733be5e955187c79f7f7fd906799))
- enable balances query only if wallet addr available ([#1818](https://github.com/regen-network/regen-web/issues/1818)) ([956392b](https://github.com/regen-network/regen-web/commit/956392bf3eadbd8c8c8afbedbe4b93f294c07a1b))
- filter credits with 0 on all columns ([#1853](https://github.com/regen-network/regen-web/issues/1853)) ([e13f7d1](https://github.com/regen-network/regen-web/commit/e13f7d1a44a024af52d7c58f7d24d728fb508c4e))
- Handle missing fields on TCO2 credit class page ([#1817](https://github.com/regen-network/regen-web/issues/1817)) ([b80659d](https://github.com/regen-network/regen-web/commit/b80659d44b5cbdf9341866d1d1e72f0cb8690358))
- start process button onClick ([#1813](https://github.com/regen-network/regen-web/issues/1813)) ([bae5496](https://github.com/regen-network/regen-web/commit/bae549603c938e31fb37ff8ee370795514a7c297))
- update redwood bridge class ([#1829](https://github.com/regen-network/regen-web/issues/1829)) ([85415e7](https://github.com/regen-network/regen-web/commit/85415e79b9792db4c956beda275c6a48da7f695e))
- use 2 maximumFractionDigits on credit batch page ([#1816](https://github.com/regen-network/regen-web/issues/1816)) ([62a77c9](https://github.com/regen-network/regen-web/commit/62a77c976b2b058ba124f931b0f1b843cf13a74f))
- use quantityFormatNumberOptions in BatchTotalsGrid ([#1843](https://github.com/regen-network/regen-web/issues/1843)) ([867cafd](https://github.com/regen-network/regen-web/commit/867cafd43840f545edbb937dae90c36c11a286c8))
- various UI issues on project page ([#1825](https://github.com/regen-network/regen-web/issues/1825)) ([87b57ef](https://github.com/regen-network/regen-web/commit/87b57ef4ac74efc0588ba55bb5eb55868e9ce655))

### Features

- add OTC sales option ([#1801](https://github.com/regen-network/regen-web/issues/1801)) ([504a253](https://github.com/regen-network/regen-web/commit/504a2537fef6da7d619c9d2c4e1b7bebd7a0a776))
- add StatCard and StatsCardsSection ([#1811](https://github.com/regen-network/regen-web/issues/1811)) ([6661c79](https://github.com/regen-network/regen-web/commit/6661c79392c3ebae5f1ea68cc1afa922b54f39b1))
- add user profile header ([#1821](https://github.com/regen-network/regen-web/issues/1821)) ([a7cbc3a](https://github.com/regen-network/regen-web/commit/a7cbc3a04108b4cc4be6f0f1ef7a69ea1ffcf863))
- backport recent changes from react-17 branch ([#1810](https://github.com/regen-network/regen-web/issues/1810)) ([78d7987](https://github.com/regen-network/regen-web/commit/78d798784872fde0ebb7fb63afc2a54797748d4b))
- edit project button ([#1805](https://github.com/regen-network/regen-web/issues/1805)) ([734b715](https://github.com/regen-network/regen-web/commit/734b715a8b1034c8ab72f00ade5fac4d199782ec))
- implement double-csrf pattern and enable withCredentials for the registry-server graphql client ([#1798](https://github.com/regen-network/regen-web/issues/1798)) ([0b945a3](https://github.com/regen-network/regen-web/commit/0b945a30bb27245beace802be96cfeec79ba94dc))
- Implement Keplr login flow ([#1814](https://github.com/regen-network/regen-web/issues/1814)) ([3c89133](https://github.com/regen-network/regen-web/commit/3c89133fef4a1e44c2d5e104ea04413fd021d405))
- Implement Keplr logout ([#1819](https://github.com/regen-network/regen-web/issues/1819)) ([6047ce5](https://github.com/regen-network/regen-web/commit/6047ce5ddf6f0939b2b559f426e9fb182a92bc67))
- include credentials files requests ([#1841](https://github.com/regen-network/regen-web/issues/1841)) ([54f9159](https://github.com/regen-network/regen-web/commit/54f9159cd147126dc12f83f22b91c3ce0951b06a))
- profile social links ([#1839](https://github.com/regen-network/regen-web/issues/1839)) ([7654ec0](https://github.com/regen-network/regen-web/commit/7654ec0f11f195b0fe03427319cc87432d7b321b))
- protect project edit page ([#1806](https://github.com/regen-network/regen-web/issues/1806)) ([15ac3df](https://github.com/regen-network/regen-web/commit/15ac3df5215078c1b073877eba812a4d6d9887b3))
- update /land-stewards to /project-developers and add redirect ([#1797](https://github.com/regen-network/regen-web/issues/1797)) ([9bf9ccd](https://github.com/regen-network/regen-web/commit/9bf9ccd7f4884e5ceb41bd2c478818bbbc11dbf0))
- Update project creation to use currently logged in user ([#1823](https://github.com/regen-network/regen-web/issues/1823)) ([bd63f24](https://github.com/regen-network/regen-web/commit/bd63f244c658a70d6ebf7c9e4cfbd04c30ff5c93))
- use credit credit for default project image ([#1835](https://github.com/regen-network/regen-web/issues/1835)) ([10daafd](https://github.com/regen-network/regen-web/commit/10daafd33d329fe7267e65929d5204030ae37176))
- user profile edit ([#1826](https://github.com/regen-network/regen-web/issues/1826)) ([2e53631](https://github.com/regen-network/regen-web/commit/2e53631b6637a769d35c0f2ca19fbf728a24c65b))
- wallet connection page ([#1815](https://github.com/regen-network/regen-web/issues/1815)) ([c7668da](https://github.com/regen-network/regen-web/commit/c7668da1642723c131071886819a2b0387991591))
- warning modal when user tries to navigate away after changing data on Project edit forms ([#1809](https://github.com/regen-network/regen-web/issues/1809)) ([024c74c](https://github.com/regen-network/regen-web/commit/024c74c96d44ca79f7feac32ce01f05f7a7cabd1))

## [1.2.3](https://github.com/regen-network/regen-web/compare/v1.2.2...v1.2.3) (2023-03-28)

### Bug Fixes

- handle coingecko api failure ([60f19a3](https://github.com/regen-network/regen-web/commit/60f19a353bb0cfc48e0e655a1189d69cea9313c3))

## [1.2.2](https://github.com/regen-network/regen-web/compare/v1.2.1...v1.2.2) (2023-03-24)

### Bug Fixes

- missing # ([2fa962d](https://github.com/regen-network/regen-web/commit/2fa962d3d570b402b15c1577fb8c965a0d42cfda))
- use new regen IRI for compacting credit class metadata ([a2950bd](https://github.com/regen-network/regen-web/commit/a2950bd6b57501137f8304008f0728b8a18012e9))

## [1.2.1](https://github.com/regen-network/regen-web/compare/v1.2.0...v1.2.1) (2023-02-28)

### Bug Fixes

- price usd computation ([812aef3](https://github.com/regen-network/regen-web/commit/812aef3923e429df5c73e668c37e8622f72027be))

# [1.2.0](https://github.com/regen-network/regen-web/compare/v1.1.0...v1.2.0) (2023-02-27)

### Bug Fixes

- CI build failing on node v18 ([#1796](https://github.com/regen-network/regen-web/issues/1796)) ([b4488c1](https://github.com/regen-network/regen-web/commit/b4488c131b1f0c6fafc99b0bc97f56817d792934))
- public account page data fetching ([#1760](https://github.com/regen-network/regen-web/issues/1760)) ([314f866](https://github.com/regen-network/regen-web/commit/314f8666bbd6fa9534958ae5105fbc79b57aa336))
- text alignment on ProjectImpactCard ([#1795](https://github.com/regen-network/regen-web/issues/1795)) ([39df91f](https://github.com/regen-network/regen-web/commit/39df91f7026dbbefbd852b08f4bc07e8a78d32e0))
- use explorer on public account page ([#1761](https://github.com/regen-network/regen-web/issues/1761)) ([2c6d0ba](https://github.com/regen-network/regen-web/commit/2c6d0ba3b03f8f89ac93a88ba6b60f3332b4a576))

### Features

- add react query to basket page and upgrade table ([#1751](https://github.com/regen-network/regen-web/issues/1751)) ([27c00de](https://github.com/regen-network/regen-web/commit/27c00de67fc89ea989d6d0b7ac137b5774efd9d3))
- add resources card to BasketDetails page ([#1729](https://github.com/regen-network/regen-web/issues/1729)) ([df4fb47](https://github.com/regen-network/regen-web/commit/df4fb47ddf7c09618623a1cb5b5f45d2dc013db8))
- add social buttons on confirmations modals ([#1772](https://github.com/regen-network/regen-web/issues/1772)) ([d5ac721](https://github.com/regen-network/regen-web/commit/d5ac7212b5256c3c79b9062a53d0fb55f13fc244))
- add support for tco2 metadata ([#1745](https://github.com/regen-network/regen-web/issues/1745)) ([737f690](https://github.com/regen-network/regen-web/commit/737f69077000e90166992d48549a2ef68e20decd))
- handle sold out projects ([#1773](https://github.com/regen-network/regen-web/issues/1773)) ([1002bfb](https://github.com/regen-network/regen-web/commit/1002bfb8abadb1b64dab9ebf4491c0ea3a3d5e22))
- new buyers page ([#1799](https://github.com/regen-network/regen-web/issues/1799)) ([c959944](https://github.com/regen-network/regen-web/commit/c9599448b57709ec563148e8eb1a75d0580c7c79))
- price column and sorting ([#1738](https://github.com/regen-network/regen-web/issues/1738)) ([8fd8856](https://github.com/regen-network/regen-web/commit/8fd8856c740599eba6d5a7ee20375cee801eb0cb))
- project forms validation ([#1794](https://github.com/regen-network/regen-web/issues/1794)) ([7335597](https://github.com/regen-network/regen-web/commit/7335597b0c03046c7c7d2184b92f85b7eba93f20))
- project non-queryable metadata ([#1701](https://github.com/regen-network/regen-web/issues/1701)) ([edb3ddf](https://github.com/regen-network/regen-web/commit/edb3ddf3c9583d028283deca16717763fb0b2038))
- sort SDGs and Impacts based on initial ordering ([#1785](https://github.com/regen-network/regen-web/issues/1785)) ([22aa75a](https://github.com/regen-network/regen-web/commit/22aa75a47116bb2f0bad6bc90310db176a26cec2))
- Update project create/edit flows to use anchored/unanchored metadata and some bug fixes ([#1746](https://github.com/regen-network/regen-web/issues/1746)) ([7469ee8](https://github.com/regen-network/regen-web/commit/7469ee85d01229428af6ca62067c19a8402ee753))
- use new icon in success modals ([#1754](https://github.com/regen-network/regen-web/issues/1754)) ([aa6e202](https://github.com/regen-network/regen-web/commit/aa6e2023cb88fbc0da5ecb22c4bf066c23b3ea6a))

### Performance Improvements

- use react query in bridge tabs ([#1771](https://github.com/regen-network/regen-web/issues/1771)) ([2122a74](https://github.com/regen-network/regen-web/commit/2122a74879627fc4876922c56e1a489d6b16fe26))
