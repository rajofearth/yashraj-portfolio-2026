(function () {
  var data = window.portfolioData;
  var external = ' target="_blank" rel="noopener"';

  function el(tag, text) {
    var node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function link(text, href) {
    var node = el('a', text);
    node.href = href;
    node.setAttribute('target', '_blank');
    node.setAttribute('rel', 'noopener');
    return node;
  }

  function renderIdentity() {
    document.querySelector('#name p').textContent = data.identity.name + ', ' + data.identity.role;
    var socials = document.querySelector('#name .social-links');
    socials.replaceChildren.apply(socials, data.identity.socials.map(function (item) { return link(item.label, item.href); }));
    document.querySelector('#description p').textContent = data.identity.description;
    document.querySelector('.who').textContent = data.identity.fullName + ' · mmxxvi';
    document.querySelector('.card-name').textContent = data.identity.fullName;
    document.querySelector('.card-role').textContent = data.identity.shortRole;
    var email = document.querySelector('.contact-links a[href^="mailto:"]');
    email.textContent = data.identity.email;
    email.href = 'mailto:' + data.identity.email;
  }

  function renderProjects() {
    var list = document.querySelector('section#projects > div#projects');
    list.replaceChildren.apply(list, data.projects.map(function (project) {
      var details = el('details');
      details.className = 'project';
      details.dataset.tags = project.tags;
      var summary = el('summary');
      var left = el('span'); left.className = 'proj-left';
      var name = el('span', project.name); name.className = 'name'; left.append(name);
      summary.append(left, el('span', project.date), el('span', project.tag));
      summary.children[1].className = 'proj-date'; summary.children[2].className = 'tag';
      details.append(summary, el('p', project.description));
      var wrap = el('div'); wrap.className = 'table-wrap';
      var table = el('table'); var caption = el('caption', project.caption); table.append(caption);
      var body = el('tbody');
      project.rows.forEach(function (row) {
        var tr = el('tr'); tr.append(el('th', row[0])); tr.lastChild.scope = 'row';
        var value = row[2] && row[2].indexOf('http') === 0 ? link(row[1], row[2]) : el('td', row[1]);
        if (row[2] && row[2].indexOf('http') !== 0) { var meter = el('meter'); meter.min = 0; meter.max = row[0].indexOf('throughput') === 0 ? 60 : 1; meter.value = row[2]; meter.setAttribute('aria-label', row[1]); tr.append(value, meter); } else tr.append(value);
        body.append(tr);
      });
      table.append(body); wrap.append(table); details.append(wrap); return details;
    }));
  }

  function renderStackAndWriting() {
    var stackBody = document.querySelector('#stack tbody');
    stackBody.replaceChildren.apply(stackBody, data.stack.map(function (row) { var tr = el('tr'); tr.append(el('td', row[0]), el('td', row[1])); return tr; }));
    var modelBody = document.querySelector('#models tbody');
    modelBody.replaceChildren.apply(modelBody, data.models.map(function (model) {
      var tr = el('tr');
      var name = el('th'); name.scope = 'row'; name.append(link(model.name, model.href));
      var description = el('td', model.description);
      var task = el('td', model.task);
      var quantized = el('td');
      if (model.quantizedHref) quantized.append(link('gguf', model.quantizedHref));
      tr.append(name, description, task, quantized);
      return tr;
    }));
    var writing = document.querySelector('.writing-list');
    writing.replaceChildren.apply(writing, data.writing.map(function (post) { var li = el('li'), a = link('', post[3]); a.removeAttribute('target'); a.removeAttribute('rel'); var time = el('time', post[0]); time.dateTime = post[1]; var title = el('span', post[2]); title.className = 'title'; a.append(time, title); li.append(a); return li; }));
  }

  renderIdentity(); renderProjects(); renderStackAndWriting();
})();
