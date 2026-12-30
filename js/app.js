/**
 * Infinity Gym — Main UI Controller (classic deferred script)
 * Single-source DOM hydration from data/content.json (with file:// fallback),
 * accessible mobile drawer w/ scroll-lock + focus restore, interactive Training
 * showcase, horizontal Facilities walkthrough, equal-height Coaches grid,
 * 3-card Membership + comparison table, and validated Enquiry dialog.
 */
(function () {
  function h(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'text') node.textContent = v;
        else if (k === 'className') node.className = v;
        else if (v === true) node.setAttribute(k, '');
        else node.setAttribute(k, String(v));
      });
    }
    if (children) {
      children.forEach(function (c) {
        if (c) node.appendChild(c);
      });
    }
    return node;
  }

  /* 0. Editorial scroll-linked crimson marquee */
  function initMarquee(items) {
    var track = document.getElementById('marquee-track');
    var band = document.getElementById('marquee-band');
    var sr = document.getElementById('marquee-sr');
    if (!track || !Array.isArray(items) || !items.length) return;

    if (sr) sr.textContent = items.join(' · ');

    // Build repeated visual sequence only (aria-hidden so screen readers read once).
    // Extra loops carry .marquee-repeat so mobile/reduced-motion CSS hides them even after resize.
    var frag = document.createDocumentFragment();
    var loops = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 3;
    for (var l = 0; l < loops; l++) {
      var repClass = l > 0 ? 'marquee-repeat' : '';
      items.forEach(function (label, idx) {
        frag.appendChild(h('span', { className: repClass || null, text: label }));
        if (idx < items.length - 1 || l < loops - 1) {
          var isTrailing = idx === items.length - 1 && l === 0;
          var sepCls = (l > 0 || isTrailing) ? 'marquee-sep marquee-repeat' : 'marquee-sep';
          frag.appendChild(h('span', { className: sepCls, text: '/' }));
        }
      });
    }
    track.replaceChildren(frag);

    if (!band || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var pending = false;
    function update() {
      pending = false;
      if (window.innerWidth <= 640) {
        band.style.setProperty('--mq-x', '0px');
        return;
      }
      var r = band.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      if (r.bottom < -80 || r.top > vh + 80) return;
      var p = (vh - r.top) / (vh + r.height);
      band.style.setProperty('--mq-x', (-p * 240).toFixed(1) + 'px');
    }
    window.addEventListener('scroll', function () {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* 1. Intro band hydration */
  function renderIntro(intro) {
    var stmt = document.getElementById('intro-statement');
    var list = document.getElementById('intro-highlights');
    if (!intro) return;
    if (stmt) stmt.textContent = intro.statement;
    if (list && Array.isArray(intro.highlights)) {
      list.replaceChildren.apply(
        list,
        intro.highlights.map(function (item) {
          return h('li', null, [
            h('strong', { text: item.label }),
            h('span', { text: item.detail }),
          ]);
        })
      );
    }
  }

  /* 2. Connected interactive Training Showcase */
  function renderTraining(items, onSelectMembership) {
    var list = document.getElementById('training-list');
    var tagsWrap = document.getElementById('training-tags');
    var frame = document.getElementById('training-frame');
    var imgEl = document.getElementById('training-feature-img');
    var capEl = document.getElementById('training-feature-caption');
    if (!list || !Array.isArray(items) || !items.length) return;

    var activeIdx = 0;

    function updateVisual(idx) {
      var item = items[idx];
      if (!frame || !imgEl || !capEl || !item) return;
      frame.classList.add('is-swapping');
      window.setTimeout(function () {
        imgEl.src = item.image;
        imgEl.alt = item.alt;
        capEl.replaceChildren(
          h('strong', { text: item.title + ' — ' }),
          document.createTextNode(item.equipment)
        );
        frame.classList.remove('is-swapping');
      }, 120);
    }

    function setActive(idx) {
      activeIdx = idx;
      var triggers = list.querySelectorAll('.training-trigger');
      var panels = list.querySelectorAll('.training-panel');
      triggers.forEach(function (btn, i) {
        var open = i === idx;
        btn.setAttribute('aria-expanded', String(open));
        var ind = btn.querySelector('.training-indicator');
        if (ind) ind.textContent = open ? '−' : '+';
      });
      panels.forEach(function (panel, i) {
        panel.hidden = i !== idx;
      });
      if (tagsWrap) {
        tagsWrap.querySelectorAll('.training-tag').forEach(function (tag, i) {
          tag.setAttribute('aria-selected', String(i === idx));
          tag.tabIndex = i === idx ? 0 : -1;
        });
      }
      updateVisual(idx);
    }

    if (tagsWrap) {
      tagsWrap.replaceChildren.apply(
        tagsWrap,
        items.map(function (item, idx) {
          var tag = h('button', {
            type: 'button',
            className: 'training-tag',
            role: 'tab',
            'aria-selected': String(idx === 0),
            tabindex: idx === 0 ? '0' : '-1',
            'data-training-tag': item.id,
            text: item.title.replace(' Training', ''),
          });
          tag.addEventListener('click', function () {
            if (activeIdx !== idx) setActive(idx);
          });
          tag.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              var next = (idx + 1) % items.length;
              setActive(next);
              tagsWrap.querySelectorAll('.training-tag')[next].focus();
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              var prev = (idx - 1 + items.length) % items.length;
              setActive(prev);
              tagsWrap.querySelectorAll('.training-tag')[prev].focus();
            }
          });
          return tag;
        })
      );
    }

    list.replaceChildren.apply(
      list,
      items.map(function (item, idx) {
        var isFirst = idx === 0;
        var btn = h(
          'button',
          {
            type: 'button',
            className: 'training-trigger',
            id: 'training-trigger-' + item.id,
            'aria-expanded': String(isFirst),
            'aria-controls': 'training-panel-' + item.id,
          },
          [
            h('span', null, [
              h('span', { className: 'training-trigger-title', text: item.title }),
              h('span', { className: 'training-trigger-sub', text: item.subtitle }),
            ]),
            h('span', { className: 'training-indicator', 'aria-hidden': 'true', text: isFirst ? '−' : '+' }),
          ]
        );

        var memLink = h('a', {
          className: 'training-panel-link',
          href: '#membership',
          text: 'View membership access →',
        });
        memLink.addEventListener('click', function () {
          if (onSelectMembership) onSelectMembership(item.title);
        });

        var panel = h(
          'div',
          {
            className: 'training-panel',
            id: 'training-panel-' + item.id,
            role: 'region',
            'aria-labelledby': 'training-trigger-' + item.id,
            hidden: !isFirst,
          },
          [
            h('img', {
              className: 'training-mobile-img',
              src: item.image,
              alt: item.alt,
              width: 762,
              height: 506,
              loading: 'lazy',
              decoding: 'async',
            }),
            h('h3', { className: 'training-mobile-title', text: item.title }),
            h('p', { className: 'training-panel-desc', text: item.description }),
            item.suitableFor
              ? h('p', { className: 'training-suitable' }, [
                  h('strong', { text: 'Best for: ' }),
                  document.createTextNode(item.suitableFor),
                ])
              : null,
            h(
              'ul',
              { className: 'training-benefits' },
              item.benefits.map(function (b) {
                return h('li', { text: b });
              })
            ),
            h('p', { className: 'training-panel-equipment' }, [
              h('strong', { text: 'Equipment: ' }),
              document.createTextNode(item.equipment),
            ]),
            memLink,
          ]
        );

        btn.addEventListener('click', function () {
          if (activeIdx !== idx) setActive(idx);
        });

        return h('div', { className: 'training-item' }, [btn, panel]);
      })
    );

    if (imgEl && capEl) {
      imgEl.src = items[0].image;
      imgEl.alt = items[0].alt;
      capEl.replaceChildren(
        h('strong', { text: items[0].title + ' — ' }),
        document.createTextNode(items[0].equipment)
      );
    }

    // Expose method so footer links can jump directly to a discipline
    window.__INFINITY_SELECT_TRAINING = function (id) {
      var idx = items.findIndex(function (t) { return t.id === id; });
      if (idx >= 0) setActive(idx);
    };
  }

  /* 3. Facilities architectural marquee (continuous smooth drift + Pause/Play + tabs + manual swipe) */
  function renderFacilities(items) {
    var rail = document.getElementById('tour-rail');
    var tabsWrap = document.getElementById('tour-tabs');
    var progressFill = document.getElementById('tour-progress-fill');
    var prevBtn = document.getElementById('tour-prev');
    var nextBtn = document.getElementById('tour-next');
    var toggleBtn = document.getElementById('tour-marquee-toggle');
    if (!rail || !tabsWrap || !Array.isArray(items) || !items.length) return;

    function buildSlide(item, isClone) {
      return h('figure', { className: 'tour-slide' }, [
        h('div', { className: 'tour-slide-media' }, [
          h('img', {
            src: item.image,
            alt: isClone ? '' : item.alt,
            width: 762,
            height: 506,
            loading: 'lazy',
            decoding: 'async',
          }),
        ]),
        h('figcaption', { className: 'tour-slide-caption' }, [
          h('div', null, [
            h('h3', { text: item.title }),
            item.conceptLabel ? h('span', { className: 'tour-slide-tag', text: item.conceptLabel }) : null,
          ]),
          h('p', { text: item.description }),
        ]),
      ]);
    }

    var primarySet = h('div', { className: 'tour-marquee-set' }, items.map(function (it) { return buildSlide(it, false); }));
    var cloneSet = h('div', { className: 'tour-marquee-set tour-marquee-set--clone', 'aria-hidden': 'true' }, items.map(function (it) { return buildSlide(it, true); }));
    var track = h('div', { className: 'tour-marquee-track' }, [primarySet, cloneSet]);
    rail.replaceChildren(track);

    var slides = Array.prototype.slice.call(primarySet.querySelectorAll('.tour-slide'));
    var current = 0;
    var userPaused = false;
    var manualMode = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 900px)').matches;
    if (manualMode) rail.classList.add('is-manual');

    window.addEventListener('resize', function () {
      var forceManual = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 900px)').matches;
      if (forceManual || userPaused) {
        manualMode = true;
        rail.classList.add('is-manual');
      } else {
        manualMode = false;
        rail.scrollLeft = 0;
        rail.classList.remove('is-manual', 'is-paused');
      }
    }, { passive: true });

    function setToggleState(paused) {
      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-pressed', String(paused));
      toggleBtn.textContent = paused ? 'Play' : 'Pause';
    }

    function setActive(idx) {
      current = Math.max(0, Math.min(slides.length - 1, idx));
      tabsWrap.querySelectorAll('.tour-tab').forEach(function (btn, i) {
        if (i === current) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
      });
      if (progressFill) {
        var step = 100 / slides.length;
        progressFill.style.width = step + '%';
        progressFill.style.transform = 'translateX(' + current * 100 + '%)';
      }
    }

    function enterManualAndGo(idx) {
      manualMode = true;
      rail.classList.add('is-manual', 'is-paused');
      setToggleState(true);
      var next = (idx + slides.length) % slides.length;
      var slide = slides[next];
      setActive(next);
      window.requestAnimationFrame(function () {
        var left = slide.offsetLeft - (rail.clientWidth - slide.offsetWidth) / 2;
        rail.scrollTo({
          left: Math.max(0, left),
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        userPaused = toggleBtn.getAttribute('aria-pressed') !== 'true';
        if (userPaused) {
          manualMode = true;
          rail.classList.add('is-manual', 'is-paused');
          setToggleState(true);
        } else {
          manualMode = false;
          rail.scrollLeft = 0;
          rail.classList.remove('is-manual', 'is-paused');
          setToggleState(false);
        }
      });
    }

    // Pause animation when offscreen to avoid wasted compositor work
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var visible = entries.some(function (e) { return e.isIntersecting; });
        rail.classList.toggle('is-offscreen', !visible);
      }, { rootMargin: '120px 0px' }).observe(rail);
    }

    tabsWrap.replaceChildren.apply(
      tabsWrap,
      items.map(function (item, i) {
        var btn = h('button', {
          type: 'button',
          className: 'tour-tab',
          'aria-current': i === 0 ? 'true' : null,
          text: item.title,
        });
        btn.addEventListener('click', function () { enterManualAndGo(i); });
        return btn;
      })
    );

    prevBtn && prevBtn.addEventListener('click', function () { enterManualAndGo(current - 1); });
    nextBtn && nextBtn.addEventListener('click', function () { enterManualAndGo(current + 1); });

    var timer = null;
    rail.addEventListener('scroll', function () {
      if (!manualMode) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        var center = rail.scrollLeft + rail.clientWidth * 0.5;
        var best = 0;
        var bestDist = Infinity;
        slides.forEach(function (s, i) {
          var dist = Math.abs(center - (s.offsetLeft + s.offsetWidth * 0.5));
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        setActive(best);
      }, 90);
    }, { passive: true });

    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); enterManualAndGo(current + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); enterManualAndGo(current - 1); }
    });
  }

  /* 4. Equal-height 4-column Coaches grid */
  function renderCoaches(items) {
    var grid = document.getElementById('coaches-grid');
    if (!grid || !Array.isArray(items)) return;

    grid.replaceChildren.apply(
      grid,
      items.map(function (item) {
        return h('article', { className: 'coach-card', 'data-reveal': '' }, [
          h('div', { className: 'coach-media' }, [
            h('img', {
              src: item.image,
              alt: item.alt,
              width: 762,
              height: 506,
              loading: 'lazy',
              decoding: 'async',
            }),
          ]),
          h('div', { className: 'coach-body' }, [
            h('h3', { className: 'coach-role', text: item.role }),
            h('p', { className: 'coach-specialty', text: item.specialty }),
            h('p', { className: 'coach-desc', text: item.description }),
          ]),
        ]);
      })
    );
  }

  /* 4b. Member Experience — Human storytelling cards */
  function renderExperience(items) {
    var grid = document.getElementById('experience-grid');
    if (!grid || !Array.isArray(items) || !items.length) return;
    grid.replaceChildren.apply(
      grid,
      items.map(function (item) {
        return h('figure', { className: 'experience-card', 'data-reveal': '' }, [
          h('div', { className: 'experience-media' }, [
            h('img', {
              src: item.image,
              alt: item.alt,
              width: 1200,
              height: 800,
              loading: 'lazy',
              decoding: 'async',
            }),
          ]),
          h('figcaption', { className: 'experience-body' }, [
            h('h3', { text: item.title }),
            h('p', { text: item.description }),
          ]),
        ]);
      })
    );
  }

  /* 5. Three Equal-Width Membership Cards + Billing Cycles + Comparison Table */
  function renderMembership(items, comparison, pricing, openEnquiry) {
    var grid = document.getElementById('membership-grid');
    var tabsWrap = document.getElementById('billing-tabs');
    var compareBody = document.getElementById('compare-tbody');
    var compareToggle = document.getElementById('compare-toggle');
    var compareWrap = document.getElementById('compare-wrap');
    var disclosureEl = document.getElementById('membership-disclosure');
    var fmt = window.INFINITY_FORMAT_INR || function (n) { return '₹' + n; };

    var cycles = (pricing && Array.isArray(pricing.billingCycles) && pricing.billingCycles.length)
      ? pricing.billingCycles
      : [{ id: 'monthly', label: 'Monthly', shortPeriod: '/month', months: 1 }];
    var activeCycle = cycles[0];

    if (disclosureEl && pricing && pricing.disclosure) {
      disclosureEl.textContent = pricing.disclosure;
    }

    function getPrice(plan, cycle) {
      if (plan.prices && typeof plan.prices[cycle.id] === 'number') return plan.prices[cycle.id];
      return plan.price;
    }

    function syncPrices() {
      if (!Array.isArray(items)) return;
      items.forEach(function (plan) {
        var amount = getPrice(plan, activeCycle);
        var formatted = fmt(amount);
        var priceEl = document.getElementById('plan-price-' + plan.id);
        var periodEl = document.getElementById('plan-period-' + plan.id);
        var equivEl = document.getElementById('plan-equiv-' + plan.id);
        if (priceEl) priceEl.textContent = formatted;
        if (periodEl) periodEl.textContent = activeCycle.shortPeriod;
        if (equivEl) {
          equivEl.textContent = activeCycle.months > 1
            ? 'Approx. ' + fmt(Math.round(amount / activeCycle.months)) + '/month equivalent'
            : '\u00A0';
        }

        var th = document.getElementById('compare-th-' + plan.id);
        if (th) {
          th.replaceChildren(
            document.createTextNode(plan.name),
            h('span', { className: 'compare-price-sub', text: formatted + activeCycle.shortPeriod })
          );
        }
      });

      if (window.__INFINITY_SET_PLANS) {
        window.__INFINITY_SET_PLANS(items, activeCycle);
      }
    }

    if (tabsWrap) {
      tabsWrap.replaceChildren.apply(
        tabsWrap,
        cycles.map(function (cycle, idx) {
          var btn = h('button', {
            type: 'button',
            className: 'billing-tab',
            role: 'tab',
            'aria-selected': String(idx === 0),
            tabindex: idx === 0 ? '0' : '-1',
            'data-billing-cycle': cycle.id,
            text: cycle.label,
          });
          btn.addEventListener('click', function () {
            activeCycle = cycle;
            tabsWrap.querySelectorAll('.billing-tab').forEach(function (t, i) {
              t.setAttribute('aria-selected', String(i === idx));
              t.tabIndex = i === idx ? 0 : -1;
            });
            syncPrices();
          });
          btn.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              var nextIdx = e.key === 'ArrowRight' ? (idx + 1) % cycles.length : (idx - 1 + cycles.length) % cycles.length;
              var btns = tabsWrap.querySelectorAll('.billing-tab');
              btns[nextIdx].click();
              btns[nextIdx].focus();
            }
          });
          return btn;
        })
      );
    }

    if (grid && Array.isArray(items)) {
      grid.replaceChildren.apply(
        grid,
        items.map(function (plan) {
          var btn = h('button', {
            type: 'button',
            className: plan.featured ? 'btn btn-primary btn-full' : 'btn btn-ghost btn-full',
            'data-open-enquiry': plan.name,
            text: plan.cta,
          });
          btn.addEventListener('click', function () {
            openEnquiry(plan.name);
          });

          return h(
            'article',
            {
              className: plan.featured ? 'plan-card plan-card--featured' : 'plan-card',
              'data-reveal': '',
            },
            [
              h('h3', { className: 'plan-name', text: plan.name }),
              h('p', { className: 'plan-tagline', text: plan.tagline }),
              h('div', { className: 'plan-price-wrap' }, [
                h('p', { className: 'plan-price' }, [
                  h('span', { className: 'plan-price-amount', id: 'plan-price-' + plan.id, text: fmt(getPrice(plan, activeCycle)) }),
                  h('span', { className: 'plan-price-period', id: 'plan-period-' + plan.id, text: activeCycle.shortPeriod }),
                ]),
                h('p', { className: 'plan-price-equiv', id: 'plan-equiv-' + plan.id, text: '\u00A0' }),
              ]),
              h('p', { className: 'plan-best-for' }, [
                h('strong', { text: 'Best for: ' }),
                document.createTextNode(plan.bestFor || plan.tagline),
              ]),
              h('p', { className: 'plan-desc', text: plan.description }),
              h(
                'ul',
                { className: 'plan-features' },
                plan.features.map(function (f) { return h('li', { text: f }); })
              ),
              btn,
            ]
          );
        })
      );

      syncPrices();
    }

    if (compareBody && Array.isArray(comparison)) {
      compareBody.replaceChildren.apply(
        compareBody,
        comparison.map(function (row) {
          function cell(val) {
            return h('td', {
              className: val ? 'compare-yes' : 'compare-no',
              'aria-label': val ? 'Included' : 'Not included',
              text: val ? '✓' : '—',
            });
          }
          return h('tr', null, [
            h('td', { text: row.feature }),
            cell(row.foundation),
            cell(row.performance),
            cell(row.coaching),
          ]);
        })
      );
    }

    if (compareToggle && compareWrap) {
      compareToggle.addEventListener('click', function () {
        var expanded = compareToggle.getAttribute('aria-expanded') === 'true';
        compareToggle.setAttribute('aria-expanded', String(!expanded));
        compareWrap.hidden = expanded;
        compareToggle.textContent = expanded ? 'Compare all features +' : 'Hide comparison −';
      });
    }
  }

  /* 6. FAQ accordion */
  function renderFaqs(items) {
    var list = document.getElementById('faq-list');
    if (!list || !Array.isArray(items)) return;

    list.replaceChildren.apply(
      list,
      items.map(function (item, i) {
        return h('details', { className: 'faq-item', open: i === 0 }, [
          h('summary', { text: item.q }),
          h('p', { className: 'faq-answer', text: item.a }),
        ]);
      })
    );
  }

  /* 6b. Config-ready client contact channels (renders ONLY genuine non-empty values) */
  function renderContactChannels(contact) {
    var box = document.getElementById('contact-channels');
    if (!box || !contact) return;
    var nodes = [];
    if (contact.phone) {
      nodes.push(h('a', { href: 'tel:' + contact.phone.replace(/[^+\d]/g, ''), text: 'Phone: ' + contact.phone }));
    }
    if (contact.email) {
      nodes.push(h('a', { href: 'mailto:' + contact.email, text: 'Email: ' + contact.email }));
    }
    if (contact.whatsapp) {
      nodes.push(h('a', { href: 'https://wa.me/' + contact.whatsapp.replace(/\D/g, ''), target: '_blank', rel: 'noopener noreferrer', text: 'WhatsApp enquiry' }));
    }
    if (contact.address) {
      nodes.push(h('span', { className: 'contact-meta', text: contact.address }));
    }
    if (contact.hours) {
      nodes.push(h('span', { className: 'contact-meta', text: 'Hours: ' + contact.hours }));
    }
    if (contact.mapsUrl) {
      nodes.push(h('a', { href: contact.mapsUrl, target: '_blank', rel: 'noopener noreferrer', text: 'Open directions →' }));
    }
    if (nodes.length) {
      box.hidden = false;
      box.replaceChildren.apply(box, nodes);
    } else {
      box.hidden = true;
    }
  }

  /* 7. Header, active-section indicator & scroll-locked accessible mobile drawer */
  function initHeaderAndDrawer() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));

    function updateHeader() {
      var solid = window.scrollY > 24;
      if (header) header.classList.toggle('is-solid', solid);
      if (window.scrollY < 160) {
        navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
      }
    }
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    var sections = navLinks
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      var io = new IntersectionObserver(
        function (entries) {
          if (window.scrollY < 160) return;
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              if (link.getAttribute('href') === id) link.setAttribute('aria-current', 'true');
              else link.removeAttribute('aria-current');
            });
          });
        },
        { rootMargin: '-32% 0px -56% 0px' }
      );
      sections.forEach(function (s) { io.observe(s); });
    }

    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      drawer.hidden = !open;
      if (backdrop) backdrop.hidden = !open;
      document.body.classList.toggle('nav-open', open);
      if (open) {
        var first = drawer.querySelector('a');
        if (first) first.focus();
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    backdrop && backdrop.addEventListener('click', function () {
      setOpen(false);
      toggle.focus();
    });

    drawer.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () { setOpen(false); });
    });

    // Basic keyboard focus trap while mobile drawer is open
    document.addEventListener('keydown', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.focus();
      } else if (e.key === 'Tab') {
        var focusable = Array.prototype.slice.call(drawer.querySelectorAll('a, button'));
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && !drawer.hidden) setOpen(false);
    });
  }

  /* 8. Client-side validated Enquiry <dialog> */
  function initEnquiryDialog() {
    var dialog = document.getElementById('enquiry-dialog');
    var titleSpan = document.getElementById('dialog-plan-name');
    var planSelect = document.getElementById('enquiry-plan');
    var form = document.getElementById('enquiry-form');
    var nameInput = document.getElementById('enquiry-name');
    var emailInput = document.getElementById('enquiry-email');
    var nameErr = document.getElementById('enquiry-name-error');
    var emailErr = document.getElementById('enquiry-email-error');
    var statusEl = document.getElementById('enquiry-status');
    var closeBtn = document.getElementById('dialog-close');
    var lastTrigger = null;

    if (!dialog || typeof dialog.showModal !== 'function') {
      return function () {};
    }

    function clearFeedback() {
      if (nameErr) nameErr.textContent = '';
      if (emailErr) emailErr.textContent = '';
      nameInput && nameInput.removeAttribute('aria-invalid');
      emailInput && emailInput.removeAttribute('aria-invalid');
      if (statusEl) {
        statusEl.hidden = true;
        statusEl.textContent = '';
      }
    }

    var plansByName = {};
    var activeCycleInfo = { id: 'monthly', label: 'Monthly', shortPeriod: '/month' };
    var fmt = window.INFINITY_FORMAT_INR || function (n) { return '₹' + n; };

    function getPlanAmount(p) {
      if (!p) return null;
      if (p.prices && typeof p.prices[activeCycleInfo.id] === 'number') return p.prices[activeCycleInfo.id];
      return typeof p.price === 'number' ? p.price : null;
    }

    function setDialogHeading(name) {
      var p = plansByName[name.toLowerCase()];
      var amt = getPlanAmount(p);
      var suffix = amt !== null
        ? ' — ' + activeCycleInfo.label + ' (' + fmt(amt) + activeCycleInfo.shortPeriod + ')'
        : '';
      if (titleSpan) titleSpan.textContent = name + suffix;
    }

    function openEnquiry(planName) {
      lastTrigger = document.activeElement;
      clearFeedback();
      var chosen = planName || 'Performance';
      setDialogHeading(chosen);
      if (planSelect) {
        for (var i = 0; i < planSelect.options.length; i++) {
          if (planSelect.options[i].value.toLowerCase() === chosen.toLowerCase()) {
            planSelect.selectedIndex = i;
            break;
          }
        }
      }
      dialog.showModal();
    }

    function closeEnquiry() {
      dialog.close();
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    }

    if (planSelect && titleSpan) {
      planSelect.addEventListener('change', function () {
        setDialogHeading(planSelect.value);
      });
    }

    window.__INFINITY_SET_PLANS = function (plans, cycle) {
      if (!Array.isArray(plans)) return;
      if (cycle && cycle.id) activeCycleInfo = cycle;
      plans.forEach(function (pl) { plansByName[pl.name.toLowerCase()] = pl; });
      if (planSelect) {
        Array.prototype.slice.call(planSelect.options).forEach(function (opt) {
          var pl = plansByName[opt.value.toLowerCase()];
          var amt = getPlanAmount(pl);
          if (pl && amt !== null) {
            opt.textContent = pl.name + ' (' + fmt(amt) + activeCycleInfo.shortPeriod + ')';
          }
        });
      }
    };

    document.querySelectorAll('[data-open-enquiry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openEnquiry(btn.getAttribute('data-open-enquiry'));
      });
    });

    closeBtn && closeBtn.addEventListener('click', closeEnquiry);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeEnquiry();
    });
    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeEnquiry();
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        clearFeedback();
        var valid = true;

        var nameVal = (nameInput && nameInput.value || '').trim();
        var emailVal = (emailInput && emailInput.value || '').trim();

        if (nameVal.length < 2) {
          valid = false;
          if (nameErr) nameErr.textContent = 'Please enter your name.';
          nameInput && nameInput.setAttribute('aria-invalid', 'true');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          valid = false;
          if (emailErr) emailErr.textContent = 'Please enter a valid email address.';
          emailInput && emailInput.setAttribute('aria-invalid', 'true');
        }

        if (!valid) {
          var firstInvalid = form.querySelector('[aria-invalid="true"]');
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        var selected = planSelect ? planSelect.value : 'Membership';
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent =
            'Demo validation passed for ' +
            selected +
            '. No enquiry was transmitted because this is a fictional static concept with no connected backend.';
        }
      });
    }

    return openEnquiry;
  }

  /* 9. Subtle directional pointer lighting on desktop membership cards */
  function initMembershipLighting() {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !fine) return;
    document.querySelectorAll('.plan-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
      });
    });
  }

  /* 10. Scroll-linked closing photograph depth */
  function initClosingDepth() {
    var sec = document.getElementById('closing');
    if (!sec || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var pending = false;
    function update() {
      pending = false;
      if (window.innerWidth < 821) {
        sec.style.setProperty('--closing-y', '0px');
        return;
      }
      var r = sec.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      if (r.bottom < -100 || r.top > vh + 100) return;
      var p = (vh - r.top) / (vh + r.height);
      sec.style.setProperty('--closing-y', ((p - 0.5) * 44).toFixed(2) + 'px');
    }
    window.addEventListener('scroll', function () {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* 11. Footer discipline shortcuts & scroll reveals */
  function initFooterDisciplineLinks() {
    document.querySelectorAll('[data-training-link]').forEach(function (a) {
      a.addEventListener('click', function () {
        var id = a.getAttribute('data-training-link');
        if (window.__INFINITY_SELECT_TRAINING) window.__INFINITY_SELECT_TRAINING(id);
      });
    });
  }

  function initReveals() {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var els = document.querySelectorAll('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window) || !els.length) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    document.documentElement.classList.add('js-motion');
    var io = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    els.forEach(function (el) { io.observe(el); });
  }

  function setYear() {
    var y = document.getElementById('current-year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function init() {
    setYear();
    initHeaderAndDrawer();
    var openEnquiry = initEnquiryDialog();

    window.INFINITY_GYM_DATA.load().then(function (data) {
      var c = data.content;
      if (window.__INFINITY_SET_PLANS) window.__INFINITY_SET_PLANS(c.membership);
      initMarquee(c.marquee);
      renderIntro(c.intro);
      renderTraining(c.training);
      renderFacilities(c.facilities);
      renderCoaches(c.coaches);
      renderExperience(c.experience);
      renderMembership(c.membership, c.comparison, c.membershipPricing, openEnquiry);
      renderFaqs(c.faqs);
      renderContactChannels(c.contact);
      initMembershipLighting();
      initClosingDepth();
      initFooterDisciplineLinks();
      initReveals();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
