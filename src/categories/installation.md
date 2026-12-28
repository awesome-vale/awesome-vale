---
title: "Install Vale: Homebrew, Docker, npm, winget and more"
description: "{count} ways to install Vale on macOS, Linux and Windows: Homebrew, Chocolatey, Scoop, winget, Snap, APT, Docker, npm, PyPI, conda, Nix and more."
heading: Install Vale
topic: installing Vale
---

### How do I install Vale on macOS?

Use Homebrew:

```sh
brew install vale
```

The official [installation guide](https://docs.vale.sh/topics/installation) lists every other option.

### How do I install Vale on Windows?

Use the package manager that you already have:

```powershell
choco install vale
scoop install vale
winget install -e --id errata-ai.Vale
```

### How do I install Vale on Ubuntu or Debian?

Vale is not in the standard Ubuntu and Debian repositories. The shortest way is Snap:

```sh
sudo snap install vale
```

To use APT, add the [pkg.haus](https://pkg.haus) archive first, then run `sudo apt install vale`. You can also download a binary from the [releases page](https://github.com/vale-cli/vale/releases).

### How do I run Vale with Docker?

Use the [jdkato/vale](https://hub.docker.com/r/jdkato/vale) image. From the root of your project, mount the folder and lint it:

```sh
docker run --rm -v "$(pwd):/docs" -w /docs jdkato/vale .
```

Pin a version with a tag, such as `jdkato/vale:v3.32.0`.

### How do I give a whole team the same version?

Declare Vale in the project, so that every writer and the CI job use one version:

```sh
mise use vale@3.32.0                    # any project
npm install --save-dev @vale-cli/vale   # Node.js projects
pip install vale                        # Python projects
```

### How do I check that Vale is installed?

Run `vale --version`. It prints the version number.
