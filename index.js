"use strict";
// The Rig Veda Deva
// Copyright ©2000-2026 Quinn Arjuna Michaels; All rights reserved.  
// Owner Signature Required For Lawful Use.  
// Distributed under VLA:48481591723653311984 LICENSE.md
// Sunday, July 5, 2026 - 2:36:10 PM PST

import Deva from '@indra.ai/deva';
import pkg from './package.json' with {type:'json'};
const {agent,vars} = pkg.data;
import utils from './utils.js';

import {methods} from './methods/index.js';
import {func} from './func/index.js';

// set the __dirname
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';    
const __dirname = dirname(fileURLToPath(import.meta.url));

const info = {
  id: pkg.id,
  name: pkg.name,
  describe: pkg.description,
  version: pkg.version,
  dir: __dirname,
  url: pkg.homepage,
  git: pkg.repository.url,
  bugs: pkg.bugs.url,
  author: pkg.author,
  license: pkg.license,
  VLA: pkg.VLA,
  copyright: pkg.copyright,
};

const VedaDeva = new Deva({
  info,
  agent,
  vars,
  utils,
  listeners: {},
  modules: {},
  devas: {},
  func,
  methods,
  onReady(data, resolve) {
    const {VLA} = this.info();
    this.prompt(`${this.vars.messages.ready} > VLA:${VLA.uid}`);
    this.action('resolve', `onReady:${data.id.uid}`);
    return resolve(data);
  },
});
export default VedaDeva
