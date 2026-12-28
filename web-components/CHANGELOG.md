# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.14.3](https://github.com/regen-network/regen-web/compare/v2.14.2...v2.14.3) (2026-12-28)

### Bug Fixes

- make publish retries safe once the project is on chain ([fd386dc](https://github.com/regen-network/regen-web/commit/fd386dcd56608942e5f9ed9d487c1a9f6408cf60))

## [2.14.2](https://github.com/regen-network/regen-web/compare/v2.14.1...v2.14.2) (2026-12-21)

### Bug Fixes

- check links users write before rendering them ([#2849](https://github.com/regen-network/regen-web/issues/2849)) ([b3f9b85](https://github.com/regen-network/regen-web/commit/b3f9b85da0361a6d7351cf6e25063430a49805d0))
- sanitize user-written HTML before rendering it ([#2848](https://github.com/regen-network/regen-web/issues/2848)) ([f38625c](https://github.com/regen-network/regen-web/commit/f38625c133ef81fd88bd8a5cc8f723166abee39c))

# [2.14.0](https://github.com/regen-network/regen-web/compare/v2.13.1...v2.14.0) (2026-05-21)

### Bug Fixes

- APP-898 mobile menu toggle ([#2824](https://github.com/regen-network/regen-web/issues/2824)) ([3ccd98e](https://github.com/regen-network/regen-web/commit/3ccd98ec28647a298912cf53f1fc22f5b6679fb8))

### Features

- APP-855 implement data posts table in dashboard projects ([#2810](https://github.com/regen-network/regen-web/issues/2810)) ([abdeebd](https://github.com/regen-network/regen-web/commit/abdeebd5a8a799ad950667cdcc33bb06f759a4ab))
- APP-869 multi org support ([#2820](https://github.com/regen-network/regen-web/issues/2820)) ([ee91c75](https://github.com/regen-network/regen-web/commit/ee91c75a4160e202bb7bb7bedf2e0c7acf0b78b5))
- APP-882 Update author role permissions ([#2811](https://github.com/regen-network/regen-web/issues/2811)) ([98e3a16](https://github.com/regen-network/regen-web/commit/98e3a1608f3b091d6c05bcd704c1dfcc3014708e))
- APP-891 allow creation of fiat sell orders from internal RND account ([#2831](https://github.com/regen-network/regen-web/issues/2831)) ([e551000](https://github.com/regen-network/regen-web/commit/e551000f48476f4589fee0a64a38bce058d3148e))

# [2.13.0](https://github.com/regen-network/regen-web/compare/v2.12.2...v2.13.0) (2026-04-07)

### Bug Fixes

- APP-873 image not showing on post page ([#2805](https://github.com/regen-network/regen-web/issues/2805)) ([653d889](https://github.com/regen-network/regen-web/commit/653d889d7ca522e31fcaf59a635e2c7e21a6aa35))
- APP-875 disable create org and fix dashboard when using wallet connect ([#2804](https://github.com/regen-network/regen-web/issues/2804)) ([f8a734d](https://github.com/regen-network/regen-web/commit/f8a734dd7edf8c901992f600fdd5a14c2473e350))

### Features

- APP-799 support for data post multi-user editing ([#2793](https://github.com/regen-network/regen-web/issues/2793)) ([b382b6a](https://github.com/regen-network/regen-web/commit/b382b6afbbf5a4c4bfd2528972395d07d9c83dc8))

## [2.12.1](https://github.com/regen-network/regen-web/compare/v2.12.0...v2.12.1) (2026-02-23)

### Bug Fixes

- org enabled ui ([bbfa952](https://github.com/regen-network/regen-web/commit/bbfa952fa5cb0398f0db77bbc158e9ef2797bb15))

# [2.12.0](https://github.com/regen-network/regen-web/compare/v2.11.1...v2.12.0) (2026-02-10)

### Bug Fixes

- APP-737 empty state email profile ([#2717](https://github.com/regen-network/regen-web/issues/2717)) ([3fe3703](https://github.com/regen-network/regen-web/commit/3fe370332e74223f7e0ba551db5e938bd1edd6ab))
- APP-825 ui issues in create org flow ([#2777](https://github.com/regen-network/regen-web/issues/2777)) ([899bb4f](https://github.com/regen-network/regen-web/commit/899bb4fbc1880348042c39e1ae610dbe504af074))
- APP-850 various issues with org creation/profile ([#2784](https://github.com/regen-network/regen-web/issues/2784)) ([ea98b35](https://github.com/regen-network/regen-web/commit/ea98b35efe666480b344c227a8d3d474974ffa2c))
- APP-860 opacity fix ([#2786](https://github.com/regen-network/regen-web/issues/2786)) ([fd8a54d](https://github.com/regen-network/regen-web/commit/fd8a54d63c11b213bfd88eba27f4cbfb878a4ef9))
- APP-865 fix send confirmation modal bug ([#2788](https://github.com/regen-network/regen-web/issues/2788)) ([98f56d3](https://github.com/regen-network/regen-web/commit/98f56d33835d0979d2545526336155a7aa51dc3a))

### Features

- APP-671 individual project dashboard header ([#2699](https://github.com/regen-network/regen-web/issues/2699)) ([c7b76cc](https://github.com/regen-network/regen-web/commit/c7b76cc910ea754de863b65a10a826ff31899479))
- APP-674 project collaborators and org members tables ([#2701](https://github.com/regen-network/regen-web/issues/2701)) ([3f19451](https://github.com/regen-network/regen-web/commit/3f1945143ee19505a6ef36408dd0964f5ec7c6f3))
- APP-731 migrate projects from personal account ([#2698](https://github.com/regen-network/regen-web/issues/2698)) ([2f728d8](https://github.com/regen-network/regen-web/commit/2f728d8570b471b29080d096dab52950fbf7b6e0))
- APP-750 rm double no credits in credit batches, add no credit c… ([#2706](https://github.com/regen-network/regen-web/issues/2706)) ([17a6a93](https://github.com/regen-network/regen-web/commit/17a6a934ab954396b15f55ca0ad5e6bd8b61b998))
- APP-752 text appears blank in dropdown menus ([#2723](https://github.com/regen-network/regen-web/issues/2723)) ([1b6cd8f](https://github.com/regen-network/regen-web/commit/1b6cd8f4132f0a27b1d68ab2105251dcc9fad0de))
- APP-760 hide photo download icon ([#2733](https://github.com/regen-network/regen-web/issues/2733)) ([0db18d1](https://github.com/regen-network/regen-web/commit/0db18d17f315e1a303e4719b6168596608beb336))
- APP-762 Upgrade user dropdown based on feedback ([#2735](https://github.com/regen-network/regen-web/issues/2735)) ([73e498a](https://github.com/regen-network/regen-web/commit/73e498a8cd2cb8c466bfc7b7f09f804fe0cd64e0))
- APP-776 Create new organization - 1. Organization profile ([#2737](https://github.com/regen-network/regen-web/issues/2737)) ([e5174e5](https://github.com/regen-network/regen-web/commit/e5174e5ccecf3828ce83d1306eb8048522169fb6))
- APP-777 Create new organization - 2. migrate projects (part 1) ([#2745](https://github.com/regen-network/regen-web/issues/2745)) ([b393dbe](https://github.com/regen-network/regen-web/commit/b393dbeec94df6d8ef7392291da81538fd746aaa))
- APP-777 create organization - 2 migrate projects ([#2748](https://github.com/regen-network/regen-web/issues/2748)) ([b51b9ee](https://github.com/regen-network/regen-web/commit/b51b9eecfa4db924c0cd1704a10c914882c13d1e))
- APP-778 create new organization 3 personal info ([#2747](https://github.com/regen-network/regen-web/issues/2747)) ([6afbd64](https://github.com/regen-network/regen-web/commit/6afbd64c63dbd64b3c196617f585bd8384811e8d))
- APP-779 Create new organization 4. invite members ([#2741](https://github.com/regen-network/regen-web/issues/2741)) ([fe4f645](https://github.com/regen-network/regen-web/commit/fe4f645ac6a7b165469d5b663492a9b6d5811d46))
- APP-789 organization dashboard context switcher ([#2751](https://github.com/regen-network/regen-web/issues/2751)) ([e991014](https://github.com/regen-network/regen-web/commit/e991014eb924f0b443db8761e48248a407b7dd72))
- APP-790 dashboard projects ([#2760](https://github.com/regen-network/regen-web/issues/2760)) ([9e43591](https://github.com/regen-network/regen-web/commit/9e43591e9c94372fb0dd80fb87b63cee8beb8478))
- APP-792 member on boarding from email notification link ([#2768](https://github.com/regen-network/regen-web/issues/2768)) ([cdb4df7](https://github.com/regen-network/regen-web/commit/cdb4df7f7a83f859b1eb22b7d1635bcf558253e8))
- APP-793 project creation from org ([#2765](https://github.com/regen-network/regen-web/issues/2765)) ([c3d981e](https://github.com/regen-network/regen-web/commit/c3d981ef556c9f7777ee79a2d3cb85c84792bbe0))
- APP-795 organization profile page ([#2756](https://github.com/regen-network/regen-web/issues/2756)) ([07aa585](https://github.com/regen-network/regen-web/commit/07aa5856e668ddda309e75d81e3d6c06ae342d3b))
- next migration initial phase ([#2749](https://github.com/regen-network/regen-web/issues/2749)) ([6381720](https://github.com/regen-network/regen-web/commit/63817205038fda1af62e3bdbc445998e65125424))

# [2.11.0](https://github.com/regen-network/regen-web/compare/v2.10.1...v2.11.0) (2025-08-04)

### Features

- APP-673 add member card UI ([#2693](https://github.com/regen-network/regen-web/issues/2693)) ([ae97761](https://github.com/regen-network/regen-web/commit/ae97761aa0c3ea0b4667809394b451f6db07af06))
- APP-706 Allow account with Stripe integration to create USD sell orders ([#2676](https://github.com/regen-network/regen-web/issues/2676)) ([72a2c97](https://github.com/regen-network/regen-web/commit/72a2c97420ba56bc8676c29cb5abfff503aa11cc))

# [2.10.0](https://github.com/regen-network/regen-web/compare/v2.9.5...v2.10.0) (2025-07-22)

### Features

- APP-668 Dashboard left navigation [UI only] ([#2657](https://github.com/regen-network/regen-web/issues/2657)) ([7a0844e](https://github.com/regen-network/regen-web/commit/7a0844ebac4370fec43b902eddb171b8b448d57b))
- APP-669 user menu dropdown ([#2658](https://github.com/regen-network/regen-web/issues/2658)) ([e055056](https://github.com/regen-network/regen-web/commit/e05505644c43b20dd16e0cb9af2fe717efead2dd))
- APP-670 integrate new user personal dashboard ([#2674](https://github.com/regen-network/regen-web/issues/2674)) ([86fbc7e](https://github.com/regen-network/regen-web/commit/86fbc7e41590268972c961dfc7599ad910fc55f7))
- APP-686 seller dashboard page ([#2663](https://github.com/regen-network/regen-web/issues/2663)) ([90173ca](https://github.com/regen-network/regen-web/commit/90173ca599985875802eb2eb43f0e87f960248ca))

## [2.9.1](https://github.com/regen-network/regen-web/compare/v2.9.0...v2.9.1) (2025-06-04)

### Bug Fixes

- estimated issuance formatting ([e648286](https://github.com/regen-network/regen-web/commit/e648286caf63e973a6d74046c643d10409fabfca))

# [2.9.0](https://github.com/regen-network/regen-web/compare/v2.8.1...v2.9.0) (2025-05-19)

### Bug Fixes

- APP-540 add support for commas in editable input ([#2598](https://github.com/regen-network/regen-web/issues/2598)) ([232e4cc](https://github.com/regen-network/regen-web/commit/232e4cc4376e0bd5409dfa885240e2728624d4a6))
- APP-585 one time password input ([#2624](https://github.com/regen-network/regen-web/issues/2624)) ([f7e9d44](https://github.com/regen-network/regen-web/commit/f7e9d441a868f4f5aabb092fcb669229bb50e2e3))
- APP-588 layout alignment improvements ([#2627](https://github.com/regen-network/regen-web/issues/2627)) ([02690d3](https://github.com/regen-network/regen-web/commit/02690d3f2a2bb7cf33d53de9150ff7af5eb670f3))
- APP-598 filters 'apply' and 'close' buttons position on mobile ([#2622](https://github.com/regen-network/regen-web/issues/2622)) ([a34b833](https://github.com/regen-network/regen-web/commit/a34b8338ed9a529821cd2b04e69174b10bd1f4e1))
- APP-609 dashboard tab icons not visible ([#2634](https://github.com/regen-network/regen-web/issues/2634)) ([d8520d4](https://github.com/regen-network/regen-web/commit/d8520d4d69f893ecf76c80c14436a3c3147b4fd5))
- APP-621 update UserMenuItem user box avatar style ([#2635](https://github.com/regen-network/regen-web/issues/2635)) ([84b9cc7](https://github.com/regen-network/regen-web/commit/84b9cc743e6e6a2b8fbe42005f516503cfc933a8))
- APP-633 credit batch creation amounts shift ([#2641](https://github.com/regen-network/regen-web/issues/2641)) ([e271d88](https://github.com/regen-network/regen-web/commit/e271d88a15adbdf0eacd8f351175512d702334c2))
- APP-682 update PrivateBadge positioning in PostCard component ([#2656](https://github.com/regen-network/regen-web/issues/2656)) ([cb268e0](https://github.com/regen-network/regen-web/commit/cb268e0881a022308bdf0147d8b2bdff42be1699))
- WWW-9 use NextLink where MUI Link and <a> tags are used ([#2645](https://github.com/regen-network/regen-web/issues/2645)) ([1495f3b](https://github.com/regen-network/regen-web/commit/1495f3b13ca56551304afc775b61fc9a2f022bbc))

### Features

- APP-578 regen api upgrade ([#2638](https://github.com/regen-network/regen-web/issues/2638)) ([d3299e1](https://github.com/regen-network/regen-web/commit/d3299e1afd350e8e8ae6af52dd9b9f7b20f07f0a))
- APP-587 "looking for over the counter sales" card on buy choose credits page ([#2632](https://github.com/regen-network/regen-web/issues/2632)) ([fda064a](https://github.com/regen-network/regen-web/commit/fda064a5330712dcc986b4ed283a85119f9cd6ad))
- APP-610 move checking email to payment info step ([#2646](https://github.com/regen-network/regen-web/issues/2646)) ([a3d19f9](https://github.com/regen-network/regen-web/commit/a3d19f9871b64c77fe2885ee9d61dcaae00ef42c))
- APP-611 standardise number formats ([#2652](https://github.com/regen-network/regen-web/issues/2652)) ([d93e468](https://github.com/regen-network/regen-web/commit/d93e468ef3311ea81a0cd0ccee7b93301e65392b))
- APP-631 more projects by admin ([#2642](https://github.com/regen-network/regen-web/issues/2642)) ([c3b75f5](https://github.com/regen-network/regen-web/commit/c3b75f54750e5b53917c8821c0db5f836829a631))
- APP-635 remove decimals from credits amounts ([#2644](https://github.com/regen-network/regen-web/issues/2644)) ([06d4f59](https://github.com/regen-network/regen-web/commit/06d4f59d141ec09fc0a0d302bb9e011388580b2a))
- APP-659 Add "for sale" to the project page credits and change "credits available" to "credits for sale" on project card ([#2653](https://github.com/regen-network/regen-web/issues/2653)) ([8535be6](https://github.com/regen-network/regen-web/commit/8535be61cfb43c72a0200242c514c4e065bbc5fd))

# [2.8.0](https://github.com/regen-network/regen-web/compare/v2.7.5...v2.8.0) (2025-02-26)

### Bug Fixes

- adjust spacing on project page ([#2560](https://github.com/regen-network/regen-web/issues/2560)) ([aa05ad6](https://github.com/regen-network/regen-web/commit/aa05ad65d9e7525db5b58a32e08ca176f314a2f9))
- APP-353 stakeholders style ([#2570](https://github.com/regen-network/regen-web/issues/2570)) ([8608078](https://github.com/regen-network/regen-web/commit/860807854311c261c767fe9235e027a8fb58974e))
- APP-383 align create project button ([#2568](https://github.com/regen-network/regen-web/issues/2568)) ([d0457d3](https://github.com/regen-network/regen-web/commit/d0457d308998f9192be1e5acb866f08c53e4193a))
- APP-404 update field and trigger validation instead of using onChange ([#2514](https://github.com/regen-network/regen-web/issues/2514)) ([e06bd1e](https://github.com/regen-network/regen-web/commit/e06bd1e6b6d0d30946458d5091d3d9913500ed59))
- APP-434 include offchain projects to more projects section for terrasos ([#2526](https://github.com/regen-network/regen-web/issues/2526)) ([a2e84ae](https://github.com/regen-network/regen-web/commit/a2e84aed17faf20aa5ee5cdcebeb4eff3a19a045))
- APP-450 handle undefined errors in buy page when seller is logged in ([#2536](https://github.com/regen-network/regen-web/issues/2536)) ([0854102](https://github.com/regen-network/regen-web/commit/08541023c0dac90b2633b1f0f3d037a8a2ae8901))
- APP-474 tebu factors UI ([#2548](https://github.com/regen-network/regen-web/issues/2548)) ([150bd0f](https://github.com/regen-network/regen-web/commit/150bd0ff7b4a514d78e5b6a6f41c715e39b5d527))
- APP-477 various Terrasos design tweaks ([#2551](https://github.com/regen-network/regen-web/issues/2551)) ([772f925](https://github.com/regen-network/regen-web/commit/772f925e92e2fc2a97648b945fce89b6b51ebc67))
- APP-478 remove color override for credibility cards on terrasos ([#2547](https://github.com/regen-network/regen-web/issues/2547)) ([bf002dc](https://github.com/regen-network/regen-web/commit/bf002dc2e3b7b435a522e51b8a1c2dbc165e6edf))
- APP-482 hide filters with no projects at all ([#2550](https://github.com/regen-network/regen-web/issues/2550)) ([83be5d3](https://github.com/regen-network/regen-web/commit/83be5d3afb9b9a149f733f9eced7974628f4b8a4))
- APP-493 white box at the bottom of the projects page ([#2559](https://github.com/regen-network/regen-web/issues/2559)) ([abfaa46](https://github.com/regen-network/regen-web/commit/abfaa4614239a85dc41adbb5fbc73d5a07d91e4c))
- APP-494 tebu factors card grid display ([#2557](https://github.com/regen-network/regen-web/issues/2557)) ([4373e31](https://github.com/regen-network/regen-web/commit/4373e31af8f06b0d586e6405603468cc13308ab3))
- APP-497 project filters overflow ([#2562](https://github.com/regen-network/regen-web/issues/2562)) ([a1ad892](https://github.com/regen-network/regen-web/commit/a1ad8929b39f741b6c1c937a6ac7c2997c712e15))
- APP-502 tebu factors small UI issues ([#2563](https://github.com/regen-network/regen-web/issues/2563)) ([f97c1c7](https://github.com/regen-network/regen-web/commit/f97c1c73679ef8ba0dd9aacc4ff687008cdcf0af))
- APP-506 update play/pause button color ([#2564](https://github.com/regen-network/regen-web/issues/2564)) ([dacdc85](https://github.com/regen-network/regen-web/commit/dacdc857b37fbec3a7b14aeefb67b9dfd59785d5))
- APP-530 spacing in Project top section ([#2582](https://github.com/regen-network/regen-web/issues/2582)) ([28eb55b](https://github.com/regen-network/regen-web/commit/28eb55bf2cf9ccd2b2cc53219330b3b8bb3723e6))
- APP-531 create batch form button label missing and other bugs ([#2583](https://github.com/regen-network/regen-web/issues/2583)) ([f1394ca](https://github.com/regen-network/regen-web/commit/f1394ca141e6b601a468ef072b40799b9f7cd119))
- APP-533 credit class type and methodology layout ([#2589](https://github.com/regen-network/regen-web/issues/2589)) ([ea9cf7c](https://github.com/regen-network/regen-web/commit/ea9cf7c0fd2a13aeeab9562320a5cdd727deb055))
- APP-556 orders UI ([#2597](https://github.com/regen-network/regen-web/issues/2597)) ([277b269](https://github.com/regen-network/regen-web/commit/277b269eaadd4e9c88777645275fdaa90235b50c))
- APP-584 adjust margin for ProfileHeader avatar ([#2617](https://github.com/regen-network/regen-web/issues/2617)) ([afa9589](https://github.com/regen-network/regen-web/commit/afa9589b580c9b66a3dd6089aaf7f80135952dbb))
- improve tooltip click zone on tebu factors ([#2556](https://github.com/regen-network/regen-web/issues/2556)) ([acba7a0](https://github.com/regen-network/regen-web/commit/acba7a06562c2da3490162463bdc8f8ffa618432))
- terrasos additional info ([#2543](https://github.com/regen-network/regen-web/issues/2543)) ([db1d003](https://github.com/regen-network/regen-web/commit/db1d00334f92ccf44c3a4d91dbc07dcebdc56240))
- WWW-6 update newsletter subscription url ([#2502](https://github.com/regen-network/regen-web/issues/2502)) ([c4a9ae3](https://github.com/regen-network/regen-web/commit/c4a9ae3b46550c7ccd401ec3c185433d613d78ed))

### Features

- add tebu and hectares tag ([#2520](https://github.com/regen-network/regen-web/issues/2520)) ([3f61f7c](https://github.com/regen-network/regen-web/commit/3f61f7c025750f6a0ff1031c1ada252d3ed49f97))
- add Terrasos Header ([#2508](https://github.com/regen-network/regen-web/issues/2508)) ([089a1e0](https://github.com/regen-network/regen-web/commit/089a1e0efdd298c876a389e2e785f1cb6d758293))
- APP-204 buy credits ([#2477](https://github.com/regen-network/regen-web/issues/2477)) ([9a5fb65](https://github.com/regen-network/regen-web/commit/9a5fb654e27cea626f338b16e536b5542068d321))
- APP-267 accounts orders page ([#2483](https://github.com/regen-network/regen-web/issues/2483)) ([4a295a8](https://github.com/regen-network/regen-web/commit/4a295a88a3286920c5d1578a6ecce8332668ce1c))
- APP-269 update user menu and profile edit sidebar with orders ([#2486](https://github.com/regen-network/regen-web/issues/2486)) ([7984e39](https://github.com/regen-network/regen-web/commit/7984e399913ee12452e7e94275dabf40fa3e73d4))
- APP-305 update projects page color ([#2504](https://github.com/regen-network/regen-web/issues/2504)) ([d6bdecb](https://github.com/regen-network/regen-web/commit/d6bdecbcf6e9b6103d406aedd455782596620f7d))
- APP-321 APP-389 add language switcher ([#2515](https://github.com/regen-network/regen-web/issues/2515)) ([abb031e](https://github.com/regen-network/regen-web/commit/abb031e14485b188add9466603f78866ca51f024))
- APP-322 terassos project filters UI ([#2487](https://github.com/regen-network/regen-web/issues/2487)) ([b883f3e](https://github.com/regen-network/regen-web/commit/b883f3ec77136e099d25debf593231dfa0a823eb))
- APP-324 Tebu Banner ([#2485](https://github.com/regen-network/regen-web/issues/2485)) ([61ba690](https://github.com/regen-network/regen-web/commit/61ba6908ad885cc7c9112f4483091dd9aff19d8e))
- APP-326 project page tebu factors UI ([#2516](https://github.com/regen-network/regen-web/issues/2516)) ([012fba2](https://github.com/regen-network/regen-web/commit/012fba2b90629e2892ccae6145e3caa77e9a5940))
- APP-330 disable "edit profile" and "settings" user menu items if using … ([#2475](https://github.com/regen-network/regen-web/issues/2475)) ([7699a01](https://github.com/regen-network/regen-web/commit/7699a01dfd31907c9c9e2d5d2f9dacc9df311433))
- APP-342 user profile certificate multiple denom ([#2533](https://github.com/regen-network/regen-web/issues/2533)) ([16eed46](https://github.com/regen-network/regen-web/commit/16eed465582b7292cb7f64354ded2d3446a19210))
- APP-352 buying options filter ([#2575](https://github.com/regen-network/regen-web/issues/2575)) ([7e52853](https://github.com/regen-network/regen-web/commit/7e528539589ae32af0a22bbc452f11c06ddfbcb1))
- APP-361 buy success ([#2519](https://github.com/regen-network/regen-web/issues/2519)) ([bbb9cc7](https://github.com/regen-network/regen-web/commit/bbb9cc763eb9f2c6f8f24489a1ce4b8c398c439c))
- APP-364 order summary card ([#2498](https://github.com/regen-network/regen-web/issues/2498)) ([01f2590](https://github.com/regen-network/regen-web/commit/01f259017bfdb7ac357c5019483b03a3c4e7ced9))
- APP-365 use new buy credits flow on Project cards ([#2503](https://github.com/regen-network/regen-web/issues/2503)) ([082e8aa](https://github.com/regen-network/regen-web/commit/082e8aac781a4bfac40f0a7e356a20ffbffaeb2f))
- APP-368 add user balance error in buy credits form ([#2501](https://github.com/regen-network/regen-web/issues/2501)) ([9965e6c](https://github.com/regen-network/regen-web/commit/9965e6c51cc2fa2059d7b960963d62f23b40b076))
- APP-374 header navigation toggle ([#2581](https://github.com/regen-network/regen-web/issues/2581)) ([77cf40a](https://github.com/regen-network/regen-web/commit/77cf40a9194dd09864ba0af089e907aac4ac5d02))
- APP-375 update /profile routes to be under /dashboard and /dashboard/admin ([#2505](https://github.com/regen-network/regen-web/issues/2505)) ([91d5a6d](https://github.com/regen-network/regen-web/commit/91d5a6d7fb0c033f68795355093abcb6a55a27ef))
- APP-444 Navigate to Regen marketplace app for certain internal links from Terrasos app ([#2531](https://github.com/regen-network/regen-web/issues/2531)) ([edf7c8f](https://github.com/regen-network/regen-web/commit/edf7c8ffb53a6822098b9814239e049879fb71c5))
- APP-526 buy flow newsletter checkbox ([#2588](https://github.com/regen-network/regen-web/issues/2588)) ([2d4fdcb](https://github.com/regen-network/regen-web/commit/2d4fdcbe0f390dd75879d5470d09c31dfc62dbeb))
- APP-545 mobile projects filters ([#2595](https://github.com/regen-network/regen-web/issues/2595)) ([56601df](https://github.com/regen-network/regen-web/commit/56601df47ef9ce3e233f1041e628b6690bf8368f))
- APP-551 crypto purchase email ([#2599](https://github.com/regen-network/regen-web/issues/2599)) ([c820042](https://github.com/regen-network/regen-web/commit/c820042db60ada0552ecc1529e7a40b12274350f))
- handle remaining translations ([#2478](https://github.com/regen-network/regen-web/issues/2478)) ([7679e9d](https://github.com/regen-network/regen-web/commit/7679e9d328ede43c13dd231ab571a37adfeb1a75))
- hide unused elements ([#2518](https://github.com/regen-network/regen-web/issues/2518)) ([4e96f56](https://github.com/regen-network/regen-web/commit/4e96f56bfbb60f524a5a39ba3d75964d49e461fc))
- translate web-components from header to inputs ([#2468](https://github.com/regen-network/regen-web/issues/2468)) ([1813741](https://github.com/regen-network/regen-web/commit/181374134d5afd983c7577cf037dec8ec6605765))
- translate web-components from map to views ([#2476](https://github.com/regen-network/regen-web/issues/2476)) ([5f4f26d](https://github.com/regen-network/regen-web/commit/5f4f26dc7edb6081c106ce50bd1e47a5cb0dfe2d))

## [2.7.5](https://github.com/regen-network/regen-web/compare/v2.7.3...v2.7.5) (2025-01-27)

### Bug Fixes

- remove canvas as a dev dependency ([e9201ea](https://github.com/regen-network/regen-web/commit/e9201eaabb56dd5192286f9daf48addec70332a6))

# [2.7.0](https://github.com/regen-network/regen-web/compare/v2.6.5...v2.7.0) (2024-09-11)

### Bug Fixes

- render photo credit field only for images in EditFileForm ([#2432](https://github.com/regen-network/regen-web/issues/2432)) ([b82ad04](https://github.com/regen-network/regen-web/commit/b82ad048aca187056d9b6f582fceae1e41a1e199))
- add state to control visibility of files window ([#2437](https://github.com/regen-network/regen-web/issues/2437)) ([bbdd94a](https://github.com/regen-network/regen-web/commit/bbdd94a434bee159bd6300a20e95279f2d571c81))
- APP-135 update Save button disabled functionality and styles ([#2396](https://github.com/regen-network/regen-web/issues/2396)) ([2bb89d9](https://github.com/regen-network/regen-web/commit/2bb89d93aff5bd99a7377327b9136f662a01c7dd))
- APP-138 long story text width ([#2392](https://github.com/regen-network/regen-web/issues/2392)) ([19cc159](https://github.com/regen-network/regen-web/commit/19cc159364f8b681481fb134b0e10cf2d7afae2a))
- APP-238 pin position on post file location picker ([#2440](https://github.com/regen-network/regen-web/issues/2440)) ([e8f1e0f](https://github.com/regen-network/regen-web/commit/e8f1e0f12a80bcaa2b56330456b5e882b2ac29dd))
- APP-262 APP-303 create post files rendering ([#2436](https://github.com/regen-network/regen-web/issues/2436)) ([13f1d7e](https://github.com/regen-network/regen-web/commit/13f1d7e2ec4153a6f4f9c5e0e2a05542d73e5a49))
- APP-277 entering latitude, longitude in the location field ([#2448](https://github.com/regen-network/regen-web/issues/2448)) ([dd31dae](https://github.com/regen-network/regen-web/commit/dd31dae250961aaabd2de48c6a457301531b2623))
- APP-294 mobile post map icons ([#2455](https://github.com/regen-network/regen-web/issues/2455)) ([422a9a5](https://github.com/regen-network/regen-web/commit/422a9a5ae2b8fe06c3a6a1f63fcbfb4d74beae2e))
- APP-299 fix mobile padding on PostFilesPublic map ([#2456](https://github.com/regen-network/regen-web/issues/2456)) ([4814cd5](https://github.com/regen-network/regen-web/commit/4814cd5aef368d242f49a8ce67173a5cb41618cb))
- APP-307 user menu translate issue ([#2445](https://github.com/regen-network/regen-web/issues/2445)) ([cd4ea08](https://github.com/regen-network/regen-web/commit/cd4ea082aee93e03c59fe1f6628f805bb5556f53))
- APP-316 decoding file URLs ([#2462](https://github.com/regen-network/regen-web/issues/2462)) ([7f0f673](https://github.com/regen-network/regen-web/commit/7f0f6739e0933ad7121c07246de8c5748d3dc16e))
- APP-335 add icon for video files in data post map ([#2463](https://github.com/regen-network/regen-web/issues/2463)) ([c025948](https://github.com/regen-network/regen-web/commit/c0259486cb72ce5c85ae7cf2de9608f48088d8df))
- remove onLoad method and use only initialViewState in PostFiles.… ([#2431](https://github.com/regen-network/regen-web/issues/2431)) ([d56b5a8](https://github.com/regen-network/regen-web/commit/d56b5a825ebd12757cf1ccd8e351e05d185ee9e6))

### Features

- APP-115 account merging ([#2370](https://github.com/regen-network/regen-web/issues/2370)) ([d2f91e6](https://github.com/regen-network/regen-web/commit/d2f91e603a6ca361a5a2d92aff3719b0ee17f092))
- APP-155 update VideoInput to detect valid url and display error ([#2385](https://github.com/regen-network/regen-web/issues/2385)) ([e272b77](https://github.com/regen-network/regen-web/commit/e272b77a09f5c7ec04feacb0b18da7e4f2a416b3))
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
- trad components part2 ([#2449](https://github.com/regen-network/regen-web/issues/2449)) ([6ab5e84](https://github.com/regen-network/regen-web/commit/6ab5e84cc9f829851bd9c91ccb67c4a42535453f))
- translate web components part1 ([#2454](https://github.com/regen-network/regen-web/issues/2454)) ([80e59d0](https://github.com/regen-network/regen-web/commit/80e59d0e7d12a0fdc50cf125fdd53ca7fcb568c2))
- translate web-components from Document to forms ([#2464](https://github.com/regen-network/regen-web/issues/2464)) ([4570801](https://github.com/regen-network/regen-web/commit/4570801995f047d11c2ee61bc4d7bf10830e9114))

## [2.6.5](https://github.com/regen-network/regen-web/compare/v2.6.4...v2.6.5) (2024-08-16)

### Bug Fixes

- APP-283 file upload ([#2435](https://github.com/regen-network/regen-web/issues/2435)) ([e4eb2f3](https://github.com/regen-network/regen-web/commit/e4eb2f35ad64e836dbfe9246f67f0c23491442f3))

# [2.6.0](https://github.com/regen-network/regen-web/compare/v2.5.1...v2.6.0) (2024-05-30)

### Bug Fixes

- APP-102 truncate profile name/email in user menu ([#2368](https://github.com/regen-network/regen-web/issues/2368)) ([995f5d6](https://github.com/regen-network/regen-web/commit/995f5d6e15dccb294574da40ab2e8ac6f245c63b))
- APP-103 ecosystem tags margin bottom ([#2358](https://github.com/regen-network/regen-web/issues/2358)) ([148feb6](https://github.com/regen-network/regen-web/commit/148feb6541ca1b83e8e0fb312498a4e52c2ae159))
- APP-114 edit profile ([#2355](https://github.com/regen-network/regen-web/issues/2355)) ([a84b291](https://github.com/regen-network/regen-web/commit/a84b2912e7cbc4639e1c88c081f862a59ee8f0ab))
- APP-126 adding multiple files at once to MediaForm gallery photos ([#2357](https://github.com/regen-network/regen-web/issues/2357)) ([60117a3](https://github.com/regen-network/regen-web/commit/60117a39e0ba4e90781e462c78cb79f91546ae13))
- APP-127 replace confirmation code when logging in with email ([#2359](https://github.com/regen-network/regen-web/issues/2359)) ([719d50d](https://github.com/regen-network/regen-web/commit/719d50dcd44f2c106784da81d1c21c9ffc3a4302))
- APP-139 upload modal layout ([#2375](https://github.com/regen-network/regen-web/issues/2375)) ([7656580](https://github.com/regen-network/regen-web/commit/76565800b76562c96df3e7aabdd914bde90d5d64))
- APP-89 story text covered by media on project page ([#2343](https://github.com/regen-network/regen-web/issues/2343)) ([edc9e6f](https://github.com/regen-network/regen-web/commit/edc9e6fd25267273dcf7e48a929849d23ff3939a))

### Features

- APP-136 show warning when clicking "view project" from project edit with unsaved changes ([#2363](https://github.com/regen-network/regen-web/issues/2363)) ([dfc343b](https://github.com/regen-network/regen-web/commit/dfc343bc8e3f19c6123e55f9c96f1a7daa244d89))
- APP-16 files drag & drop ([#2338](https://github.com/regen-network/regen-web/issues/2338)) ([5fe29d7](https://github.com/regen-network/regen-web/commit/5fe29d78e7ede07d6525200be85bfa3bb449344b))
- APP-18 upload multiple photos in project media form gallery photo by selecting multiple files in file browser ([#2346](https://github.com/regen-network/regen-web/issues/2346)) ([5ad719e](https://github.com/regen-network/regen-web/commit/5ad719e83f843c0bd43828707e61098ce8b089a1))
- APP-39 draft project tag ([#2341](https://github.com/regen-network/regen-web/issues/2341)) ([469d0b1](https://github.com/regen-network/regen-web/commit/469d0b1fdf36daaae0bffbdabd962e4e7fb8268c))
- APP-9 Add a banner at top of project pages and individual profile page on first view ([#2336](https://github.com/regen-network/regen-web/issues/2336)) ([4cb477b](https://github.com/regen-network/regen-web/commit/4cb477baaad89481d7484dbb4ec1cfba1132480d))
- APP-98 project cards update ([#2372](https://github.com/regen-network/regen-web/issues/2372)) ([59b1067](https://github.com/regen-network/regen-web/commit/59b10677e24640ac9dfc4b082237c19f95cb094f))
- post files map / gallery view UI APP-48 ([#2273](https://github.com/regen-network/regen-web/issues/2273)) ([154502d](https://github.com/regen-network/regen-web/commit/154502dfcf3355b66b56381ec3f7c73d9d0d8a5b))

# [2.4.0](https://github.com/regen-network/regen-web/compare/v2.3.0...v2.4.0) (2024-04-24)

### Features

- add list project CTA ([3c951e9](https://github.com/regen-network/regen-web/commit/3c951e9529048ff9d1942b189f684324b5aa2547))

# [2.3.0](https://github.com/regen-network/regen-web/compare/v2.2.1...v2.3.0) (2024-04-09)

### Bug Fixes

- add credentials to DELETE /files request ([#2318](https://github.com/regen-network/regen-web/issues/2318)) ([148c4a4](https://github.com/regen-network/regen-web/commit/148c4a41846804771fa993b575556d4a7ac2813c))
- roles form missing image upload and empty wallet address bug ([#2305](https://github.com/regen-network/regen-web/issues/2305)) ([a89a743](https://github.com/regen-network/regen-web/commit/a89a7433db9d432f4ee2d915ea7c1192bea33026))
- safari horizontal scroll with content overflow APP-1 ([#2328](https://github.com/regen-network/regen-web/issues/2328)) ([55231bb](https://github.com/regen-network/regen-web/commit/55231bbffbafe4c167750ad561f62462c1edf7b6))

### Features

- add loading spinner when file gets uploaded APP-10 ([#2326](https://github.com/regen-network/regen-web/issues/2326)) ([c0fc8b3](https://github.com/regen-network/regen-web/commit/c0fc8b31669bacd95b4e945ed69f6cb22b0d4206))
- add new web2 login tracking events ([#2310](https://github.com/regen-network/regen-web/issues/2310)) ([fa2347a](https://github.com/regen-network/regen-web/commit/fa2347aea088c0a3b840a0f0f4914af127f7f0a2))
- add overrides for credit type and unit information in Sanity for Credit Class pages APP-2 ([#2324](https://github.com/regen-network/regen-web/issues/2324)) ([4eb5a22](https://github.com/regen-network/regen-web/commit/4eb5a22456fe2319fbb5cf5f6c0724a4a3af481f))
- Add Post Card component APP-49 ([#2272](https://github.com/regen-network/regen-web/issues/2272)) ([73789a8](https://github.com/regen-network/regen-web/commit/73789a808e36339a0dbb26c85f77953987421ffa))
- APP-81 Hide ecocredits tab or certificates tab on profiles if tab is "hidden" or if user has no Keplr wallet ([#2333](https://github.com/regen-network/regen-web/issues/2333)) ([ceaa502](https://github.com/regen-network/regen-web/commit/ceaa502053dea3ae62f60d237f373e1569b2e139))

## [2.2.1](https://github.com/regen-network/regen-web/compare/v2.2.0...v2.2.1) (2024-03-06)

### Bug Fixes

- optimized img src ([15856e2](https://github.com/regen-network/regen-web/commit/15856e217bc39ca8b2ed5c8924faf4862cd02592))

# [2.2.0](https://github.com/regen-network/regen-web/compare/v2.1.1...v2.2.0) (2024-03-05)

**Note:** Version bump only for package web-components

## [2.1.1](https://github.com/regen-network/regen-web/compare/v2.1.0...v2.1.1) (2024-02-27)

### Bug Fixes

- font weight in header menu item ([7308108](https://github.com/regen-network/regen-web/commit/73081086a26cc3ad9609cfeec8ad744547cb1d91))

# [2.1.0](https://github.com/regen-network/regen-web/compare/v2.0.0...v2.1.0) (2024-02-27)

### Bug Fixes

- PinIcon on StaticMap (project page) ([#2293](https://github.com/regen-network/regen-web/issues/2293)) ([456eb2f](https://github.com/regen-network/regen-web/commit/456eb2f8d3009f5641156e8c14024a314a6e25a0))

### Features

- prefinance project card ([#2288](https://github.com/regen-network/regen-web/issues/2288)) ([d37e7c7](https://github.com/regen-network/regen-web/commit/d37e7c7e070539d70659bed5f7a469e223169d86))

# [2.0.0](https://github.com/regen-network/regen-web/compare/v1.14.1...v2.0.0) (2024-02-20)

### Bug Fixes

- dots height in ResponsiveSlider ([#2244](https://github.com/regen-network/regen-web/issues/2244)) ([09701d4](https://github.com/regen-network/regen-web/commit/09701d4de5b6b0410a49ce5e952606929ce2afd2))

### Features

- add and switch accounts ([#2220](https://github.com/regen-network/regen-web/issues/2220)) ([508a8d9](https://github.com/regen-network/regen-web/commit/508a8d9aadebefe61af1a14ede7c0ad477b9f5b6))
- add email address and social login options to login popup ([#2172](https://github.com/regen-network/regen-web/issues/2172)) ([7640245](https://github.com/regen-network/regen-web/commit/7640245c6b18eda14e9557dc5a152c5eedfc4181))
- add KeplrWalletConnectModal ([#2173](https://github.com/regen-network/regen-web/issues/2173)) ([a827db1](https://github.com/regen-network/regen-web/commit/a827db1dc3e3b8e004d96751c89e8f2609c219fc))
- add new post form ([#2251](https://github.com/regen-network/regen-web/issues/2251)) ([1890e12](https://github.com/regen-network/regen-web/commit/1890e12234a192fa420a4432cddb094ad114d277))
- add secondary button to EcologicalCreditCard ([#2237](https://github.com/regen-network/regen-web/issues/2237)) ([6966caa](https://github.com/regen-network/regen-web/commit/6966caafc22795e5588d0c28e725f954a0613766))
- add timer to resend passcode action ([#2222](https://github.com/regen-network/regen-web/issues/2222)) ([83d2391](https://github.com/regen-network/regen-web/commit/83d2391c67a9f559751cc3841270ba0adb1b0156))
- adjust front-end based on web2 login server updates ([#2198](https://github.com/regen-network/regen-web/issues/2198)) ([03e65b6](https://github.com/regen-network/regen-web/commit/03e65b6244c24577443bf08a07995331ecd77df3))
- connect wallet to web2 account on action ([#2219](https://github.com/regen-network/regen-web/issues/2219)) ([06bffa7](https://github.com/regen-network/regen-web/commit/06bffa72b8c4a56d20707ac0a632765c9624ac81))
- display credit class cards on account and profile ([#2181](https://github.com/regen-network/regen-web/issues/2181)) ([96d8025](https://github.com/regen-network/regen-web/commit/96d80257ff62addb476954676f28a82ddcb414fd))
- edit file form UI ([#2257](https://github.com/regen-network/regen-web/issues/2257)) ([6aea52d](https://github.com/regen-network/regen-web/commit/6aea52d392117935b506c169a0c663c4f27ae359))
- email confirmation code component ([#2189](https://github.com/regen-network/regen-web/issues/2189)) ([bd11cd9](https://github.com/regen-network/regen-web/commit/bd11cd99e5ca8b43932a612c10044707fb24d1b5))
- switch wallet warning modal ([#2227](https://github.com/regen-network/regen-web/issues/2227)) ([3935271](https://github.com/regen-network/regen-web/commit/393527106722148320048a9d85d13358afe4e2f6))
- wire email confirmation code ([#2218](https://github.com/regen-network/regen-web/issues/2218)) ([e1f1135](https://github.com/regen-network/regen-web/commit/e1f1135cf8e19b8f548c08233198a6a5af7e054f))

# [1.14.0](https://github.com/regen-network/regen-web/compare/v1.13.0...v1.14.0) (2023-10-23)

### Bug Fixes

- max button for create sell order ([#2184](https://github.com/regen-network/regen-web/issues/2184)) ([d8ab4f9](https://github.com/regen-network/regen-web/commit/d8ab4f9630a74f9e6c80b64e47677e7a574b218e))
- offchain project cards on /projects page ([#2165](https://github.com/regen-network/regen-web/issues/2165)) ([bba7669](https://github.com/regen-network/regen-web/commit/bba7669497dadadef8352d069e30b27de66e8b1a))
- project card title height ([#2163](https://github.com/regen-network/regen-web/issues/2163)) ([fb4db1e](https://github.com/regen-network/regen-web/commit/fb4db1e524c3ae2294fb8544e959b874a0e43870))

### Features

- add complete tailwind color palette ([#2183](https://github.com/regen-network/regen-web/issues/2183)) ([8eac9b2](https://github.com/regen-network/regen-web/commit/8eac9b2fc52c09bcc1047534c0646ce4ff5256d6))
- add create project without credit class option ([#2170](https://github.com/regen-network/regen-web/issues/2170)) ([8799232](https://github.com/regen-network/regen-web/commit/87992323367b3ff8581c2924445e3b23d3eb0942))
- add dynamic certificate label and icon ([#2166](https://github.com/regen-network/regen-web/issues/2166)) ([eeb6a0b](https://github.com/regen-network/regen-web/commit/eeb6a0be61996e0031943a308348ed171a4720a6))
- add projects and batches to user account dropdown ([#2146](https://github.com/regen-network/regen-web/issues/2146)) ([b2ad8c9](https://github.com/regen-network/regen-web/commit/b2ad8c9a932eb6d3a7b0d1e4fdb0afd66c8f396c))
- add user account settings page ([#2167](https://github.com/regen-network/regen-web/issues/2167)) ([f1a1d77](https://github.com/regen-network/regen-web/commit/f1a1d77055f3d63f79919badca3a09744feed943))
- edit project slug ([#2164](https://github.com/regen-network/regen-web/issues/2164)) ([3f15421](https://github.com/regen-network/regen-web/commit/3f154210f2fa5c4f1b6f7a3544f3cdc8e138b377))

# [1.13.0](https://github.com/regen-network/regen-web/compare/v1.12.2...v1.13.0) (2023-09-27)

### Bug Fixes

- run tsc at build time and fix ts errors ([#2104](https://github.com/regen-network/regen-web/issues/2104)) ([4cbad70](https://github.com/regen-network/regen-web/commit/4cbad701bbf070e8f226ddc51682856bd1a47ef7))

### Features

- display user projects on public profile ([#2099](https://github.com/regen-network/regen-web/issues/2099)) ([d27746b](https://github.com/regen-network/regen-web/commit/d27746b66c3bf3f01062fb7fbb47a1f22f4b5669))
- handle not found profile ([#2136](https://github.com/regen-network/regen-web/issues/2136)) ([dcc9565](https://github.com/regen-network/regen-web/commit/dcc9565480f9f6e4ce0eb2a5b8feccae9d37ce0d))
- migrate CreateSellOrderForm to react-hook-form ([#2132](https://github.com/regen-network/regen-web/issues/2132)) ([95ac829](https://github.com/regen-network/regen-web/commit/95ac829804b3ac65b634f865bd5d3b41b5c7bbd9))
- share profile link ([#2108](https://github.com/regen-network/regen-web/issues/2108)) ([61b0d11](https://github.com/regen-network/regen-web/commit/61b0d11db561d6181654b0fccecd457564f85b23))

# [1.12.0](https://github.com/regen-network/regen-web/compare/v1.11.0...v1.12.0) (2023-09-19)

### Bug Fixes

- A user should be able to add/update a project created outside the app ([#2060](https://github.com/regen-network/regen-web/issues/2060)) ([cb97a1e](https://github.com/regen-network/regen-web/commit/cb97a1e0ac45d6ca27916178d0b2614475372779))
- handle projects with invalide medata ([#2031](https://github.com/regen-network/regen-web/issues/2031)) ([58c5a92](https://github.com/regen-network/regen-web/commit/58c5a92d346f3c156550a9977630b900242d10df))
- project card blinking ([#2088](https://github.com/regen-network/regen-web/issues/2088)) ([f6666ad](https://github.com/regen-network/regen-web/commit/f6666ad77dbc8ed3eef09df1c74caf4f0d2377a6))
- project edit bg color and form border color and registry header borderBottom ([#2048](https://github.com/regen-network/regen-web/issues/2048)) ([e23f66c](https://github.com/regen-network/regen-web/commit/e23f66ce19b4f32c1300e1e27e5dd8125b44654d))
- react-player issue ([#2056](https://github.com/regen-network/regen-web/issues/2056)) ([49611f6](https://github.com/regen-network/regen-web/commit/49611f61939cfc5ad3a405ffa3dffe547f4042a3))
- storybook local environment ([#2038](https://github.com/regen-network/regen-web/issues/2038)) ([7d46d23](https://github.com/regen-network/regen-web/commit/7d46d232d0b80e4c2dd04f53c65f77272df574b5))
- use uppercase for avg price label ([#2030](https://github.com/regen-network/regen-web/issues/2030)) ([95560a4](https://github.com/regen-network/regen-web/commit/95560a4ef1b538c754f0d4ff8db8713ea0281e51))

### Features

- add credit class filter ([#1971](https://github.com/regen-network/regen-web/issues/1971)) ([b855844](https://github.com/regen-network/regen-web/commit/b85584497551f63f5ad4f2d91913136dbedcddda))
- add program registry to cards ([#2015](https://github.com/regen-network/regen-web/issues/2015)) ([25aca9d](https://github.com/regen-network/regen-web/commit/25aca9dd3a0c03b92fe5b1bad50a1da43b796364))
- add project impact description ([#2067](https://github.com/regen-network/regen-web/issues/2067)) ([71ec31b](https://github.com/regen-network/regen-web/commit/71ec31bf0c0c353e76f340e9f3b49e8ebf16206b))
- Add support for measured/project co-benefits and use default impact image ([#2022](https://github.com/regen-network/regen-web/issues/2022)) ([ba6a057](https://github.com/regen-network/regen-web/commit/ba6a057be382f30212c60f78bb173e93e47a22f4))
- adjust spacing project page ([#2027](https://github.com/regen-network/regen-web/issues/2027)) ([bfc4b8a](https://github.com/regen-network/regen-web/commit/bfc4b8a446eb26ea6f01af4cdf5505d5411f967d))
- complete project form migration ([#2055](https://github.com/regen-network/regen-web/issues/2055)) ([75cebea](https://github.com/regen-network/regen-web/commit/75cebea5684d6ab6b2ac0ce311e1cbe70bfdd472))
- display community projects on credit class page ([#2044](https://github.com/regen-network/regen-web/issues/2044)) ([0c604d1](https://github.com/regen-network/regen-web/commit/0c604d1ba95c26e18e6c87c17ac4e04293675ce3))
- Edit project admin from the Roles edit form ([#2054](https://github.com/regen-network/regen-web/issues/2054)) ([aabf541](https://github.com/regen-network/regen-web/commit/aabf5412a826ad49a1ff4f428b5dcf8f9594cee1))
- handle profile without address ([#2086](https://github.com/regen-network/regen-web/issues/2086)) ([10582f3](https://github.com/regen-network/regen-web/commit/10582f37319d4df8dae98cb6cd3372e0a4589413))
- move buyers page www ([#2026](https://github.com/regen-network/regen-web/issues/2026)) ([b77d538](https://github.com/regen-network/regen-web/commit/b77d538425338125c7e9fac31341ffe974de500a))
- stack credit class card items ([#2029](https://github.com/regen-network/regen-web/issues/2029)) ([00c8590](https://github.com/regen-network/regen-web/commit/00c859059648f54214f1784e61bdcb15515c4082))

# [1.11.0](https://github.com/regen-network/regen-web/compare/v1.10.0...v1.11.0) (2023-08-09)

### Bug Fixes

- first project card spacing, title and icon ([#1991](https://github.com/regen-network/regen-web/issues/1991)) ([08267fc](https://github.com/regen-network/regen-web/commit/08267fc89bab8bc24ea9dcf2ab5a1ce1b92b60dc))
- ImpactTags width on project page ([#1993](https://github.com/regen-network/regen-web/issues/1993)) ([27ad43d](https://github.com/regen-network/regen-web/commit/27ad43d4ecdde978fa812212aec7f2852e9d4e09))
- remove input props and add validation ([#1996](https://github.com/regen-network/regen-web/issues/1996)) ([ff40539](https://github.com/regen-network/regen-web/commit/ff40539bc364c0b816970a0dcb8e48575c6caa05))
- Swap out icons on profile tabs, in user "..." menus, and "not found" icons ([#2005](https://github.com/regen-network/regen-web/issues/2005)) ([e9c9017](https://github.com/regen-network/regen-web/commit/e9c901700b8d47f349f6f6a66606292aa18641ab))
- truncate function ([#1994](https://github.com/regen-network/regen-web/issues/1994)) ([72a2eb5](https://github.com/regen-network/regen-web/commit/72a2eb57237d33239fa204bfe39f1a01e6633284))
- yarn format-and-fix to ignore generated code ([#2011](https://github.com/regen-network/regen-web/issues/2011)) ([1610102](https://github.com/regen-network/regen-web/commit/1610102e162172d91608952ff4e54be06878cd73))

### Features

- add credit class details section with credibility cards ([#1970](https://github.com/regen-network/regen-web/issues/1970)) ([188564a](https://github.com/regen-network/regen-web/commit/188564a3afdeb051f0e214a50758e961dd2e49f9))
- Change project titles on project cards so that they have two lines ([#2014](https://github.com/regen-network/regen-web/issues/2014)) ([7a15d93](https://github.com/regen-network/regen-web/commit/7a15d9302d04786f9ee83229fd58ad2befd1c591))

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
- add infos credit class card ([#1928](https://github.com/regen-network/regen-web/issues/1928)) ([188158a](https://github.com/regen-network/regen-web/commit/188158a005863102ef4ff89236e5d3ae51de1f0a))
- add support for unknown metadata fields ([#1954](https://github.com/regen-network/regen-web/issues/1954)) ([fd51fcd](https://github.com/regen-network/regen-web/commit/fd51fcda4e97c1b3c7fb916225b2b6f1fa244005))
- credit class page impact entities ([#1945](https://github.com/regen-network/regen-web/issues/1945)) ([efce8ae](https://github.com/regen-network/regen-web/commit/efce8aea67a6ad6de87c9b241ffd3af20bb20b4d))
- move impact cards to top right and entities down to the project details section on project pages ([#1940](https://github.com/regen-network/regen-web/issues/1940)) ([616f02e](https://github.com/regen-network/regen-web/commit/616f02ebf839cf590c22c6811bcb5f51c638bc5e))
- OTC module on project page ([#1938](https://github.com/regen-network/regen-web/issues/1938)) ([971e353](https://github.com/regen-network/regen-web/commit/971e353bf6663c9d4a3d65980f60716a2c0cf045))
- truncate credit class card to 3 lines ([#1943](https://github.com/regen-network/regen-web/issues/1943)) ([7377d93](https://github.com/regen-network/regen-web/commit/7377d93d2a4bc81de1e6ac4123ce0688215049af))
- update project roles form to use profiles ([#1918](https://github.com/regen-network/regen-web/issues/1918)) ([f919e8b](https://github.com/regen-network/regen-web/commit/f919e8b88ac6bdca77f0c4ab47c30659f9be7890)), closes [#1920](https://github.com/regen-network/regen-web/issues/1920)
- use credit class metadata in addition to sanity credit class data ([#1935](https://github.com/regen-network/regen-web/issues/1935)) ([23970bd](https://github.com/regen-network/regen-web/commit/23970bd551d361ee1397fb69badb3774efe2921b))
- wire certificate table and page ([#1953](https://github.com/regen-network/regen-web/issues/1953)) ([afdc939](https://github.com/regen-network/regen-web/commit/afdc939f0288a53f39f8ebe8fe5e2cf659de170d))

## [1.8.2](https://github.com/regen-network/regen-web/compare/v1.8.1...v1.8.2) (2023-07-06)

### Bug Fixes

- use quotes in image background url ([530d33a](https://github.com/regen-network/regen-web/commit/530d33ace58fe399b8a1bc8f9aabfbaa565815f0))

# [1.8.0](https://github.com/regen-network/regen-web/compare/v1.7.0...v1.8.0) (2023-06-13)

### Bug Fixes

- menu dropdown that do not close properly ([#1912](https://github.com/regen-network/regen-web/issues/1912)) ([26492f2](https://github.com/regen-network/regen-web/commit/26492f29625cac4ec3e5e3069d5c0177d693e973))
- remove hidden rows from page count ([#1906](https://github.com/regen-network/regen-web/issues/1906)) ([46fa9c8](https://github.com/regen-network/regen-web/commit/46fa9c819eac99de5be0e43e7e6f9b7a76f5dac6))

### Features

- add address to account ([#1896](https://github.com/regen-network/regen-web/issues/1896)) ([8da6e3b](https://github.com/regen-network/regen-web/commit/8da6e3b5755f92be5941ed49b6d6a5897c8cbbd9))
- add certificate table and page ([#1919](https://github.com/regen-network/regen-web/issues/1919)) ([02cf959](https://github.com/regen-network/regen-web/commit/02cf959cec1bb50501617e48795f985aa14303b6))
- add profile switch warning modal ([#1916](https://github.com/regen-network/regen-web/issues/1916)) ([79bcae6](https://github.com/regen-network/regen-web/commit/79bcae6361e89cf556604c50df7011ce7a37e818))
- add verifier to project page ([#1915](https://github.com/regen-network/regen-web/issues/1915)) ([a015e27](https://github.com/regen-network/regen-web/commit/a015e27916fb939a1b222539cc4a28d1a24dcd6b))
- project details section ([#1901](https://github.com/regen-network/regen-web/issues/1901)) ([05d3aed](https://github.com/regen-network/regen-web/commit/05d3aedb7a998d175072818a9491865051d58334))
- quote buyers page ([#1923](https://github.com/regen-network/regen-web/issues/1923)) ([6228e78](https://github.com/regen-network/regen-web/commit/6228e7836e7d020b24e8f188e2f3125f96796f7f))
- update project review ([#1905](https://github.com/regen-network/regen-web/issues/1905)) ([40ebacb](https://github.com/regen-network/regen-web/commit/40ebacb0adb94cbf10975038a08cc14bed82b6fc))
- use dark topographic section ([#1917](https://github.com/regen-network/regen-web/issues/1917)) ([defc080](https://github.com/regen-network/regen-web/commit/defc0803f6ecef9471d768dcf44976807ba520e0))
- web-www NextJS migration ([#1889](https://github.com/regen-network/regen-web/issues/1889)) ([95cb95f](https://github.com/regen-network/regen-web/commit/95cb95f12fe48671717d355b5f423ab71ccc2b23))

# [1.7.0](https://github.com/regen-network/regen-web/compare/v1.6.0...v1.7.0) (2023-06-06)

### Features

- handle EVMOS denom ([cd03f1e](https://github.com/regen-network/regen-web/commit/cd03f1ef7bd231c1c2cf0883869d4ffca7dcc5f6))

# [1.5.0](https://github.com/regen-network/regen-web/compare/v1.4.6...v1.5.0) (2023-05-09)

### Features

- add gallery project pages ([#1840](https://github.com/regen-network/regen-web/issues/1840)) ([5766cb7](https://github.com/regen-network/regen-web/commit/5766cb7e2b1d91eb8193e5373adc611eda5f8b5e))
- add SDGs to impact cards ([#1846](https://github.com/regen-network/regen-web/issues/1846)) ([36cab24](https://github.com/regen-network/regen-web/commit/36cab2426c2b2653a090a1758ab684c6a70ae8fe))
- add story section to project pages ([#1869](https://github.com/regen-network/regen-web/issues/1869)) ([1f59b4a](https://github.com/regen-network/regen-web/commit/1f59b4ad8898ff9feeaa68eddf0c840290a7ef1d))
- documentation table project page ([#1875](https://github.com/regen-network/regen-web/issues/1875)) ([f30ac9d](https://github.com/regen-network/regen-web/commit/f30ac9d83d6e0b70a91fb050b46f697533a42647))
- hide old gallery photos ([#1870](https://github.com/regen-network/regen-web/issues/1870)) ([084516d](https://github.com/regen-network/regen-web/commit/084516d556ffbc46af6831c5a141385d189ec8a5))
- link project page admin to profile ([#1886](https://github.com/regen-network/regen-web/issues/1886)) ([7c5bb92](https://github.com/regen-network/regen-web/commit/7c5bb92e1e4b6c620a974f3eafece77c55d81584))
- Update description form to include story fields ([#1880](https://github.com/regen-network/regen-web/issues/1880)) ([81ec839](https://github.com/regen-network/regen-web/commit/81ec83991bc59fd84e2860208c3ae73c64a5324a))
- update media form for gallery photos ([#1884](https://github.com/regen-network/regen-web/issues/1884)) ([4f99beb](https://github.com/regen-network/regen-web/commit/4f99beb6c1776e98518cb85f6ad861c0fda66f1e)), closes [#1888](https://github.com/regen-network/regen-web/issues/1888)

### Performance Improvements

- NextJS POC ([#1867](https://github.com/regen-network/regen-web/issues/1867)) ([9a46fad](https://github.com/regen-network/regen-web/commit/9a46fadaf56d5afaceca3f7b89f41c955f4a3475))

# [1.3.0](https://github.com/regen-network/regen-web/compare/v1.2.3...v1.3.0) (2023-04-05)

### Bug Fixes

- various UI issues on project page ([#1825](https://github.com/regen-network/regen-web/issues/1825)) ([87b57ef](https://github.com/regen-network/regen-web/commit/87b57ef4ac74efc0588ba55bb5eb55868e9ce655))

### Features

- add OTC sales option ([#1801](https://github.com/regen-network/regen-web/issues/1801)) ([504a253](https://github.com/regen-network/regen-web/commit/504a2537fef6da7d619c9d2c4e1b7bebd7a0a776))
- add StatCard and StatsCardsSection ([#1811](https://github.com/regen-network/regen-web/issues/1811)) ([6661c79](https://github.com/regen-network/regen-web/commit/6661c79392c3ebae5f1ea68cc1afa922b54f39b1))
- add user profile header ([#1821](https://github.com/regen-network/regen-web/issues/1821)) ([a7cbc3a](https://github.com/regen-network/regen-web/commit/a7cbc3a04108b4cc4be6f0f1ef7a69ea1ffcf863))
- backport recent changes from react-17 branch ([#1810](https://github.com/regen-network/regen-web/issues/1810)) ([78d7987](https://github.com/regen-network/regen-web/commit/78d798784872fde0ebb7fb63afc2a54797748d4b))
- edit project button ([#1805](https://github.com/regen-network/regen-web/issues/1805)) ([734b715](https://github.com/regen-network/regen-web/commit/734b715a8b1034c8ab72f00ade5fac4d199782ec))
- Implement Keplr logout ([#1819](https://github.com/regen-network/regen-web/issues/1819)) ([6047ce5](https://github.com/regen-network/regen-web/commit/6047ce5ddf6f0939b2b559f426e9fb182a92bc67))
- include credentials files requests ([#1841](https://github.com/regen-network/regen-web/issues/1841)) ([54f9159](https://github.com/regen-network/regen-web/commit/54f9159cd147126dc12f83f22b91c3ce0951b06a))
- profile social links ([#1839](https://github.com/regen-network/regen-web/issues/1839)) ([7654ec0](https://github.com/regen-network/regen-web/commit/7654ec0f11f195b0fe03427319cc87432d7b321b))
- user profile edit ([#1826](https://github.com/regen-network/regen-web/issues/1826)) ([2e53631](https://github.com/regen-network/regen-web/commit/2e53631b6637a769d35c0f2ca19fbf728a24c65b))
- wallet connection page ([#1815](https://github.com/regen-network/regen-web/issues/1815)) ([c7668da](https://github.com/regen-network/regen-web/commit/c7668da1642723c131071886819a2b0387991591))
- warning modal when user tries to navigate away after changing data on Project edit forms ([#1809](https://github.com/regen-network/regen-web/issues/1809)) ([024c74c](https://github.com/regen-network/regen-web/commit/024c74c96d44ca79f7feac32ce01f05f7a7cabd1))

# [1.2.0](https://github.com/regen-network/regen-web/compare/v1.1.0...v1.2.0) (2023-02-27)

### Bug Fixes

- text alignment on ProjectImpactCard ([#1795](https://github.com/regen-network/regen-web/issues/1795)) ([39df91f](https://github.com/regen-network/regen-web/commit/39df91f7026dbbefbd852b08f4bc07e8a78d32e0))

### Features

- add react query to basket page and upgrade table ([#1751](https://github.com/regen-network/regen-web/issues/1751)) ([27c00de](https://github.com/regen-network/regen-web/commit/27c00de67fc89ea989d6d0b7ac137b5774efd9d3))
- add social buttons on confirmations modals ([#1772](https://github.com/regen-network/regen-web/issues/1772)) ([d5ac721](https://github.com/regen-network/regen-web/commit/d5ac7212b5256c3c79b9062a53d0fb55f13fc244))
- handle sold out projects ([#1773](https://github.com/regen-network/regen-web/issues/1773)) ([1002bfb](https://github.com/regen-network/regen-web/commit/1002bfb8abadb1b64dab9ebf4491c0ea3a3d5e22))
- new buyers page ([#1799](https://github.com/regen-network/regen-web/issues/1799)) ([c959944](https://github.com/regen-network/regen-web/commit/c9599448b57709ec563148e8eb1a75d0580c7c79))
- price column and sorting ([#1738](https://github.com/regen-network/regen-web/issues/1738)) ([8fd8856](https://github.com/regen-network/regen-web/commit/8fd8856c740599eba6d5a7ee20375cee801eb0cb))
- project forms validation ([#1794](https://github.com/regen-network/regen-web/issues/1794)) ([7335597](https://github.com/regen-network/regen-web/commit/7335597b0c03046c7c7d2184b92f85b7eba93f20))
- project non-queryable metadata ([#1701](https://github.com/regen-network/regen-web/issues/1701)) ([edb3ddf](https://github.com/regen-network/regen-web/commit/edb3ddf3c9583d028283deca16717763fb0b2038))
- Update project create/edit flows to use anchored/unanchored metadata and some bug fixes ([#1746](https://github.com/regen-network/regen-web/issues/1746)) ([7469ee8](https://github.com/regen-network/regen-web/commit/7469ee85d01229428af6ca62067c19a8402ee753))
- use new icon in success modals ([#1754](https://github.com/regen-network/regen-web/issues/1754)) ([aa6e202](https://github.com/regen-network/regen-web/commit/aa6e2023cb88fbc0da5ecb22c4bf066c23b3ea6a))
