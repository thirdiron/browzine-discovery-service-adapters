describe("Primo Model >", function() {
  var primo = {}, journalResponse = {}, articleResponse = {}, eocArticleResponse = {};

  beforeEach(function() {
    primo = browzine.primo;

    journalResponse = {
      "data": [{
        "id": 10292,
        "type": "journals",
        "title": "New England Journal of Medicine (NEJM)",
        "issn": "00284793",
        "sjrValue": 14.619,
        "coverImageUrl": "https://assets.thirdiron.com/images/covers/0028-4793.png",
        "browzineEnabled": true,
        "browzineWebLink": "https://browzine.com/libraries/XXX/journals/10292"
      }, {
        "id": 10289,
        "type": "journals",
        "title": "The Boston Medical and Surgical Journal",
        "issn": "00966762",
        "sjrValue": 0,
        "coverImageUrl": "https://assets.thirdiron.com/default-journal-cover.png",
        "browzineEnabled": false,
        "externalLink": "http://za2uf4ps7f.search.serialssolutions.com/?V=1.0&N=100&L=za2uf4ps7f&S=I_M&C=0096-6762"
        },
      ]
    };

    articleResponse = {
      "data": {
        "id": 55134408,
        "type": "articles",
        "title": "New England Journal of Medicine reconsiders relationship with industry",
        "date": "2015-05-12",
        "authors": "McCarthy, M.",
        "inPress": false,
        "availableThroughBrowzine": true,
        "startPage": "h2575",
        "endPage": "h2575",
        "browzineWebLink": "https://browzine.com/libraries/XXX/journals/18126/issues/7764583?showArticleInContext=doi:10.1136/bmj.h2575",
        "fullTextFile": "https://develop.browzine.com/libraries/XXX/articles/55134408/full-text-file",
        "contentLocation": "https://develop.browzine.com/libraries/XXX/articles/55134408",
        "retractionNoticeUrl": "https://develop.libkey.io/libraries/1252/10.1155/2019/5730746"
      },
      "included": [{
        "id": 18126,
        "type": "journals",
        "title": "theBMJ",
        "issn": "09598138",
        "sjrValue": 2.567,
        "coverImageUrl": "https://assets.thirdiron.com/images/covers/0959-8138.png",
        "browzineEnabled": true,
        "browzineWebLink": "https://develop.browzine.com/libraries/XXX/journals/18126"
      }]
    };

    eocArticleResponse = {
      "data": {
        "id": 26652324,
        "type": "articles",
        "title": "A tritherapy combination of a fusion protein vaccine with immune‐modulating doses of sequential chemotherapies in an optimized regimen completely eradicates large tumors in mice",
        "date": "2010-05-12",
        "authors": "Song, Xinxin; Guo, Wenzhong; Cui, Jianfeng; Qian, Xinlai; Yi, Linan; Chang, Mengjiao; Cai, Qiliang; Zhao, Qingzheng",
        "inPress": false,
        "doi": "10.1002/ijc.25451",
        "openAccess": true,
        "startPage": "326",
        "endPage": "",
        "availableThroughBrowzine": true,
        "fullTextFile": "https://develop.libkey.io/libraries/XXXX/articles/26652324/full-text-file?utm_source=api_716",
        "contentLocation": "https://develop.libkey.io/libraries/XXXX/articles/26652324/content-location",
        "browzineWebLink": "https://develop.browzine.com/libraries/XXXX/journals/13016/issues/4629899?showArticleInContext=doi:10.1002%2Fijc.25451&utm_source=api_716",
        "expressionOfConcernNoticeUrl": "https://develop.libkey.io/libraries/XXXX/10.1002/ijc.25451",
        "included": [
          {
            "id": 13016,
            "type": "journals",
            "title": "International Journal of Cancer",
            "issn": "00207136",
            "sjrValue": 2.259,
            "coverImageUrl": "https://assets.thirdiron.com/images/covers/0020-7136.png",
            "browzineEnabled": true,
            "browzineWebLink": "https://develop.browzine.com/libraries/XXXX/journals/13016?utm_source=api_716"
          }
        ]
      }
    }
  });

  afterEach(function() {

  });

  it("primo model should exist", function() {
    expect(primo).toBeDefined();
  });

  describe("primo model isJournal method >", function() {
    it("should identify a journal with singular journal type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      expect(primo.isJournal(scope)).toEqual(true);
    });

    it("should identify a journal with plural journal type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journals"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      expect(primo.isJournal(scope)).toEqual(true);
    });

    it("should only identify a journal as a journal type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      expect(primo.isJournal(scope)).toEqual(false);
    });
  });

  describe("primo model isArticle method >", function() {
    it("should identify an article with singular article type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.isArticle(scope)).toEqual(true);
    });

    it("should identify an article with plural article type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["articles"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.isArticle(scope)).toEqual(true);
    });

    it("should only identify an article as a article type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.isArticle(scope)).toEqual(false);
    });

    it("should identify a review as an article type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["review"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.isArticle(scope)).toEqual(true);
    });

    it("should identify a review with plural type as an article type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["reviews"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.isArticle(scope)).toEqual(true);
    });
  });

  describe("primo model getScope method >", function() {
    it("should retrieve the scope from a search result", function() {
      var $scope = {
        $parent: {
          $ctrl: {
            $element: {},
            result: {
              pnx: {
                display: {
                  type: ["journal"]
                },

                addata: {
                  issn: ["0096-6762", "0028-4793"]
                }
              }
            }
          }
        }
      };

      var scope = primo.getScope($scope);

      expect(scope).toBeDefined();
      expect(scope.result).toBeDefined();
      expect(scope.result.pnx).toBeDefined();
      expect(scope.result.pnx.display).toBeDefined();
      expect(scope.result.pnx.display.type).toBeDefined();
      expect(scope.result.pnx.addata).toBeDefined();
      expect(scope.result.pnx.addata.issn).toBeDefined();

      expect(scope.result.pnx.display.type[0]).toEqual("journal");
      expect(scope.result.pnx.addata.issn[0]).toEqual("0096-6762");
      expect(scope.result.pnx.addata.issn[1]).toEqual("0028-4793");
    });


    it("should retrieve the scope after clicking a specific search result", function() {
      var $scope = {
        $parent: {
          $ctrl: {
            parentCtrl: {
              $element: {},
              result: {
                pnx: {
                  display: {
                    type: ["article"]
                  },

                  addata: {
                    doi: ["10.1002/ejhf.2115"]
                  }
                }
              }
            }
          }
        }
      };



      var scope = primo.getScope($scope);

      expect(scope).toBeDefined();
      expect(scope.result).toBeDefined();
      expect(scope.result.pnx).toBeDefined();
      expect(scope.result.pnx.display).toBeDefined();
      expect(scope.result.pnx.display.type).toBeDefined();
      expect(scope.result.pnx.addata).toBeDefined();
      expect(scope.result.pnx.addata.doi).toBeDefined();

      expect(scope.result.pnx.display.type[0]).toEqual("article");
      expect(scope.result.pnx.addata.doi[0]).toEqual("10.1002/ejhf.2115");
    });
  });


  describe("primo model getResult method >", function() {
    it("should include a result object from prmSearchResultAvailabilityLineAfterController $scope", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var result = primo.getResult(scope);
      expect(result).toBeDefined();
    });

    it("should include a result object from prmSearchResultThumbnailContainerAfterController $scope", function() {
      var scope = {
        item: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var result = primo.getResult(scope);
      expect(result).toBeDefined();
    });
  });

  describe("primo model urlRewrite method >", function() {
    it("should rewrite the public api domain", function() {
      var url = "https://api.thirdiron.com/public/v1/libraries/XXX";
      expect(primo.urlRewrite(url)).toEqual("https://public-api.thirdiron.com/public/v1/libraries/XXX");
    });

    it("should not rewrite the public api domain when the public-api domain already exists", function() {
      var url = "https://public-api.thirdiron.com/public/v1/libraries/XXX";
      expect(primo.urlRewrite(url)).toEqual("https://public-api.thirdiron.com/public/v1/libraries/XXX");
    });
  });

  describe("primo model libraryIdOverride method >", function() {
    beforeEach(function() {
      browzine.libraryId = 123;
      delete browzine.api;
    });

    afterEach(function() {
      delete browzine.libraryId;
      browzine.api = "https://public-api.thirdiron.com/public/v1/libraries/XXX";
    });

    it("should override the libraryId on the api endpoint when specified", function() {
      expect(primo.libraryIdOverride(primo.urlRewrite(browzine.api))).toEqual("https://public-api.thirdiron.com/public/v1/libraries/123");
    });

    it("should override the libraryId on the api endpoint even when an api endpoint is specified", function() {
      browzine.api = "https://public-api.thirdiron.com/public/v1/libraries/XXX";
      expect(primo.libraryIdOverride(primo.urlRewrite(browzine.api))).toEqual("https://public-api.thirdiron.com/public/v1/libraries/123");
    });

    it("should return the customer supplied api endpoint when a libraryId is not specified", function() {
      delete browzine.libraryId;
      browzine.api = "https://public-api.thirdiron.com/public/v1/libraries/XXX";

      expect(primo.libraryIdOverride(primo.urlRewrite(browzine.api))).toEqual("https://public-api.thirdiron.com/public/v1/libraries/XXX");
    });
  });

  describe("primo model libraryIdOverride method staging >", function() {
    beforeEach(function() {
      delete browzine.api;
    });

    afterEach(function() {
      delete browzine.libraryId;
      browzine.api = "https://staging-api.thirdiron.com/public/v1/libraries/XXX";
    });

    it("should return the customer supplied api endpoint when a libraryId is not specified", function() {
      delete browzine.libraryId;
      browzine.api = "https://staging-api.thirdiron.com/public/v1/libraries/XXX";
      expect(primo.libraryIdOverride(primo.urlRewrite(browzine.api))).toEqual("https://staging-api.thirdiron.com/public/v1/libraries/XXX");
    });
  });

  describe("primo model shouldEnhance method >", function() {
    it("should not enhance a search result without scope data", function() {
      var scope = {};

      expect(primo.shouldEnhance(scope)).toEqual(false);
    });

    it("should enhance a journal search result with an issn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(true);
    });

    it("should enhance a journal search result with an eissn, but no issn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              eissn: ["0096-6762"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(true);
    });

    it("should enhance a journal search result with both an issn and an eissn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0028-4793"],
              eissn: ["0096-6762"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(true);
    });

    it("should enhance a journal search result with an uppercase content type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["Journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(true);
    });

    it("should enhance an article search result with a doi", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(true);
    });

    it("should enhance an article search result with an uppercase content type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["Article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(true);
    });

    it("should not enhance a journal search result without an issn or eissn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: []
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(false);
    });

    it("should not enhance an article search result without a doi or issn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: [],
              doi: []
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(false);
    });

    it("should enhance an article search result journal cover with an issn even without a doi", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: []
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(true);
    });

    it("should not enhance a journal search result without a content type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(false);
    });

    it("should not enhance an article search result without a content type", function() {
      var scope = {
        result: {
          pnx: {
            display: {
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.shouldEnhance(scope)).toEqual(false);
    });
  });

  describe("primo model getIssn method >", function() {
    it("should retrieve an issn from a journal search result with an issn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      expect(primo.getIssn(scope)).toEqual("00284793");
    });

    it("should retrieve an eissn from a journal search result with an eissn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              eissn: ["0096-6762"]
            }
          }
        }
      };

      expect(primo.getIssn(scope)).toEqual("00966762");
    });

    it("should retrieve an issn from a journal search result with both an issn and an eissn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0028-4793"],
              eissn: ["0096-6762"]
            }
          }
        }
      };

      expect(primo.getIssn(scope)).toEqual("00284793");
    });

    it("should only retrieve issn formats", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["Whitman, Mary C., Wen Fan, Lorena Rela, Diego J. Rodriguez-Gil, and Charles A. Greer. 2009. “Blood Vessels Form a Migratory Scaffold in the Rostral Migratory Stream.” The Journal of Comparative Neurology 516 (2) (September 10): 94–104. doi:10.1002/cne.22093.", "0021-9967"]
            }
          }
        }
      };

      expect(primo.getIssn(scope)).toEqual("00219967");
    });
  });

  describe("primo model getDoi method >", function() {
    it("should retrieve a doi from an article search result with a doi", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.getDoi(scope)).toEqual(encodeURIComponent("10.1136/bmj.h2575"));
    });

    it("should retrieve an empty string from an article search result without a doi", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: []
            }
          }
        }
      };

      expect(primo.getDoi(scope)).toEqual("");
    });
  });

  describe("primo model getEndpoint method >", function() {
    it("should build a journal endpoint for a journal search result", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      expect(primo.getEndpoint(scope)).toContain("search?issns=00284793");
    });

    it("should build a multiple journal endpoint for a journal search result with more than one issn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      expect(primo.getEndpoint(scope)).toContain("search?issns=00966762%2C00284793");
    });

    it("should select the eissn when the journal search result has no issn", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: [],
              eissn: ["0096-6762"]
            }
          }
        }
      };

      expect(primo.getEndpoint(scope)).toContain("search?issns=00966762");
    });

    it("should build an article endpoint for an article search result", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.getEndpoint(scope)).toContain("articles/doi/10.1136%2Fbmj.h2575");
    });

    it("should build an article endpoint for an article search result and include its journal", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.getEndpoint(scope)).toContain("articles/doi/10.1136%2Fbmj.h2575?include=journal,library");
    });

    it("should build a journal endpoint for an article search result with a journal issn but no article doi", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      expect(primo.getEndpoint(scope)).toContain("search?issns=00284793");
    });
  });

  describe("primo model getUnpaywallEndpoint method >", function() {
    afterEach(function() {
      delete browzine.unpaywallEmailAddressKey;
    });

    it("should build an article endpoint for an article search result", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      browzine.unpaywallEmailAddressKey = "info@thirdiron.com";

      expect(primo.getUnpaywallEndpoint(scope)).toContain("https://api.unpaywall.org/v2/10.1136%2Fbmj.h2575");
    });

    it("should build an article endpoint for an article search result only when an email address key is provided", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      expect(primo.getUnpaywallEndpoint(scope)).toBeUndefined();
    });
  });

  describe("primo model getUnpaywallUsable method >", function() {

    it("should return true if an article and data unpaywallUsable is true", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };
      const articleResponseWithUnpaywallUsable = {...articleResponse};
      articleResponseWithUnpaywallUsable.data.unpaywallUsable = true;
      var data = primo.getData(articleResponseWithUnpaywallUsable);
      expect(data).toBeDefined();
      expect(primo.getUnpaywallUsable(scope, data)).toEqual(true);
    });

    it("should return false if an article and data unpaywallUsable is false", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };
      const articleResponseWithUnpaywallUsable = {...articleResponse};
      articleResponseWithUnpaywallUsable.data.unpaywallUsable = false;
      var data = primo.getData(articleResponseWithUnpaywallUsable);
      expect(data).toBeDefined();
      expect(primo.getUnpaywallUsable(scope, data)).toEqual(false);
    });

    it("should return true if an article and data has no unpaywallUsable field", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };
      var data = primo.getData(articleResponse);
      expect(data).toBeDefined();
      expect(primo.getUnpaywallUsable(scope, data)).toEqual(true);
    });

    it("should return true if an article and no data", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };
      expect(primo.getUnpaywallUsable(scope, undefined)).toEqual(true);
    });

    it("should return false if not an article", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0028-4793"],
            }
          }
        }
      };
      const journalResponseWithUnpaywallUsable = {...journalResponse};
      journalResponseWithUnpaywallUsable.data.unpaywallUsable = false;
      var data = primo.getData(journalResponseWithUnpaywallUsable);
      expect(data).toBeDefined();
      expect(primo.getUnpaywallUsable(scope, data)).toEqual(false);
    });

  });

  describe("primo model getBrowZineWebLink method >", function() {
    it("should include a browzineWebLink in the BrowZine API response for a journal", function() {
      var data = primo.getData(journalResponse);
      expect(data).toBeDefined();
      expect(primo.getBrowZineWebLink(data)).toEqual("https://browzine.com/libraries/XXX/journals/10292");
    });

    it("should include a browzineWebLink in the BrowZine API response for an article", function() {
      var data = primo.getData(articleResponse);
      expect(data).toBeDefined();
      expect(primo.getBrowZineWebLink(data)).toEqual("https://browzine.com/libraries/XXX/journals/18126/issues/7764583?showArticleInContext=doi:10.1136/bmj.h2575");
    });
  });

  describe("primo model getCoverImageUrl method >", function() {
    it("should include a coverImageUrl in the BrowZine API response for a journal", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var data = primo.getData(journalResponse);
      var journal = primo.getIncludedJournal(journalResponse);

      expect(data).toBeDefined();
      expect(journal).toBeNull();

      expect(primo.getCoverImageUrl(scope, data, journal)).toEqual("https://assets.thirdiron.com/images/covers/0028-4793.png");
    });

    it("should include a coverImageUrl in the BrowZine API response for an article", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var journal = primo.getIncludedJournal(articleResponse);

      expect(data).toBeDefined();
      expect(journal).toBeDefined();

      expect(primo.getCoverImageUrl(scope, data, journal)).toEqual("https://assets.thirdiron.com/images/covers/0959-8138.png");
    });

    it("should include a coverImageUrl in the BrowZine API response for an article with a journal issn but no article doi", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var data = primo.getData(journalResponse);
      var journal = primo.getIncludedJournal(journalResponse);

      expect(data).toBeDefined();
      expect(journal).toBeNull();

      expect(primo.getCoverImageUrl(scope, data, journal)).toEqual("https://assets.thirdiron.com/images/covers/0028-4793.png");
    });
  });

  describe("primo model getBrowZineEnabled method >", function() {
    it("should include a browzineEnabled flag in the BrowZine API response for a journal", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var data = primo.getData(journalResponse);
      var journal = primo.getIncludedJournal(journalResponse);

      expect(primo.getBrowZineEnabled(scope, data, journal)).toEqual(true);
    });
  });

  describe("primo model isDefaultCoverImage method >", function() {
    it("should return false when an actual coverImageUrl is returned by the API", function() {
      var coverImageUrl = "https://assets.thirdiron.com/images/covers/0028-4793.png";
      expect(primo.isDefaultCoverImage(coverImageUrl)).toEqual(false);
    });

    it("should return true when a default coverImageUrl is returned by the API", function() {
      var coverImageUrl = "https://assets.thirdiron.com/images/covers/default.png";
      expect(primo.isDefaultCoverImage(coverImageUrl)).toEqual(true);
    });
  });

  describe("primo model getData method >", function() {
    it("should return data when the journal is browzineEnabled", function() {
      var data = primo.getData(journalResponse);
      expect(data).toBeDefined();
    });

    it("should not return data when the journal is not browzineEnabled", function() {
      journalResponse.data[0].browzineEnabled = false;
      var data = primo.getData(journalResponse);
      expect(data).toEqual(undefined);
    });

    it("should return data for an article", function() {
      var data = primo.getData(articleResponse);
      expect(data).toBeDefined();
    });
  });

  describe("primo model getDirectToPDFUrl method >", function() {
    it("should not return a direct to pdf url for journal search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var data = primo.getData(journalResponse);

      expect(data).toBeDefined();

      expect(primo.getDirectToPDFUrl(scope, data)).toBeNull();
    });

    it("should return a direct to pdf url for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);

      expect(data).toBeDefined();

      expect(primo.getDirectToPDFUrl(scope, data)).toEqual("https://develop.browzine.com/libraries/XXX/articles/55134408/full-text-file");
    });

    it("should not return a direct to pdf url for article search results with no doi and in a journal that is not browzineEnabled", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      journalResponse.data[0].browzineEnabled = false;
      var data = primo.getData(journalResponse);

      expect(data).toEqual(undefined);

      expect(primo.getDirectToPDFUrl(scope, data)).toEqual(null);
    });
  });

  describe("primo model getArticleLinkUrl method >", function() {
    it("should not return an article link url for journal search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var data = primo.getData(journalResponse);

      expect(data).toBeDefined();

      expect(primo.getArticleLinkUrl(scope, data)).toBeNull();
    });

    it("should return an article link url for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);

      expect(data).toBeDefined();

      expect(primo.getArticleLinkUrl(scope, data)).toEqual("https://develop.browzine.com/libraries/XXX/articles/55134408");
    });

    it("should not return an article link url for article search results with no doi and in a journal that is not browzineEnabled", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      journalResponse.data[0].browzineEnabled = false;
      var data = primo.getData(journalResponse);

      expect(data).toEqual(undefined);

      expect(primo.getArticleLinkUrl(scope, data)).toEqual(null);
    });
  });

  describe("primo model getArticleRetractionUrl method >", function() {
    it("should not return a retraction url for journal search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793"]
            }
          }
        }
      };

      var data = primo.getData(journalResponse);

      expect(data).toBeDefined();

      expect(primo.getArticleRetractionUrl(scope, data)).toBeNull();
    });

    it("should return a retraction url for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);

      expect(data).toBeDefined();

      expect(primo.getArticleRetractionUrl(scope, data)).toEqual("https://develop.libkey.io/libraries/1252/10.1155/2019/5730746");
    });

    it("should not return a retraction url for article search results with no doi and in a journal that is not browzineEnabled", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"]
            }
          }
        }
      };

      journalResponse.data[0].browzineEnabled = false;
      var data = primo.getData(journalResponse);

      expect(data).toEqual(undefined);

      expect(primo.getArticleRetractionUrl(scope, data)).toEqual(null);
    });
  });

  describe("primo model getArticleEOCNoticeUrl method >", function () {
    it("should not return an eoc url for journal search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793, 0020-7136"]
            }
          }
        }
      };

      var data = primo.getData(journalResponse);

      expect(data).toBeDefined();

      expect(primo.getArticleEOCNoticeUrl(scope, data)).toBeNull();
    });

    it("should return an eoc url for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0020-7136"],
              doi: ["10.1002/ijc.25451"]
            }
          }
        }
      };

      var data = primo.getData(eocArticleResponse);

      expect(data).toBeDefined();

      expect(primo.getArticleEOCNoticeUrl(scope, data)).toEqual("https://develop.libkey.io/libraries/XXXX/10.1002/ijc.25451");
    });

    it("should not return an eoc url for article search results with no doi and in a journal that is not browzineEnabled", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0020-7136"]
            }
          }
        }
      };

      journalResponse.data[0].browzineEnabled = false;
      var data = primo.getData(journalResponse);

      expect(data).toEqual(undefined);

      expect(primo.getArticleEOCNoticeUrl(scope, data)).toEqual(null);
    });
  })

  describe("primo model getProblematicJournalNoticeUrl method >", function () {
    it("should return a problematic journal notice url for journal search results", function () {
      var scope = { result: { pnx: { display: { type: ["journal"] }, addata: { issn: ["0028-4793"] } } } };
      journalResponse.data[0].problematicJournalNoticeUrl = "https://develop.libkey.io/libraries/XXXX/journals/10292/problematic";

      var data = primo.getData(journalResponse);

      expect(primo.getProblematicJournalNoticeUrl(scope, data)).toEqual("https://develop.libkey.io/libraries/XXXX/journals/10292/problematic");
    });

    it("should not return a problematic journal notice url for article search results", function () {
      var scope = { result: { pnx: { display: { type: ["article"] }, addata: { issn: ["0028-4793"], doi: ["10.1136/bmj.h2575"] } } } };
      var data = primo.getData(articleResponse);
      data.problematicJournalNoticeUrl = "https://develop.libkey.io/libraries/XXXX/journals/10292/problematic";

      expect(primo.getProblematicJournalNoticeUrl(scope, data)).toBeNull();
    });

    it("should return null when the journal has no problematic journal notice url", function () {
      var scope = { result: { pnx: { display: { type: ["journal"] }, addata: { issn: ["0028-4793"] } } } };
      var data = primo.getData(journalResponse);

      expect(primo.getProblematicJournalNoticeUrl(scope, data)).toBeNull();
    });
  });

  describe("primo model isTrustedRepository method >", function() {
    it("should expect non nih.gov and non europepmc.org repositories to be untrusted", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119",
          "version": "publishedVersion"
        }
      };

      expect(primo.isTrustedRepository(response)).toEqual(false);
    });

    it("should expect nih.gov repositories to be trusted", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4890194/",
          "url_for_landing_page": "https://dx.doi.org/10.1016%2Fj.sjbs.2016.02.019",
          "url_for_pdf": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4890194/pdf/main.pdf",
          "version": "acceptedVersion"
        }
      };

      expect(primo.isTrustedRepository(response)).toEqual(true);
    });

    it("should expect europepmc.org repositories to be trusted", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://europepmc.org/article/MED/28794876#free-full-text",
          "url_for_landing_page": "http://doi.org/10.1186/s40248-017-0101-8",
          "url_for_pdf": "https://europepmc.org/backend/ptpmcrender.fcgi?accid=PMC5545842&blobtype=pdf",
          "version": "acceptedVersion"
        }
      };

      expect(primo.isTrustedRepository(response)).toEqual(true);
    });
  });

  describe("primo model isUnknownVersion method >", function() {
    it("should expect an empty string version property to validate as an unknown version", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119",
          "version": ""
        }
      };

      expect(primo.isUnknownVersion(response)).toEqual(true);
    });

    it("should expect a non-existent version property to validate as an unknown version", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119"
        }
      };

      expect(primo.isUnknownVersion(response)).toEqual(true);
    });

    it("should expect a null version property to validate as an unknown version", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119",
          "version": null
        }
      };

      expect(primo.isUnknownVersion(response)).toEqual(true);
    });
  });

  describe("primo model getUnpaywallArticlePDFUrl method >", function() {
    it("should return an unpaywall pdf url for publishedVersion of article hosted by publisher", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119",
          "version": "publishedVersion"
        }
      };

      expect(primo.getUnpaywallArticlePDFUrl(response)).toEqual("http://jaha.org.ro/index.php/JAHA/article/download/142/119");
    });

    it("should return an unpaywall pdf url for publishedVersion of article hosted by repository", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119",
          "version": "publishedVersion"
        }
      };

      expect(primo.getUnpaywallArticlePDFUrl(response)).toEqual("http://jaha.org.ro/index.php/JAHA/article/download/142/119");
    });

    it("should return an unpaywall pdf url for article hosted by publisher of unknown version from a trusted repository like nih.gov", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472",
          "version": null
        }
      };

      expect(primo.getUnpaywallArticlePDFUrl(response)).toEqual("https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472");
    });

    it("should return an unpaywall pdf url for article hosted by publisher of unknown version from a trusted repository like europepmc.org", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "https://www.europepmc.org/pmc/articles/PMC6041472",
          "version": null
        }
      };

      expect(primo.getUnpaywallArticlePDFUrl(response)).toEqual("https://www.europepmc.org/pmc/articles/PMC6041472");
    });

    it("should return an unpaywall article pdf url for article hosted by repository of unknown version from a trusted repository like nih.gov", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": "e32e740fde0998433a4",
          "evidence": "oa repository (via OAI-PMH doi match)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc0",
          "pmh_id": "oai:diposit.ub.edu:2445/147225",
          "repository_institution": "Universitat de Barcelona - Dipòsit Digital de la Universitat de Barcelona",
          "updated": "2020-02-20T17:30:21.829852",
          "url": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf-do-not-use",
          "url_for_landing_page": "http://hdl.handle.net/2445/147225",
          "url_for_pdf": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472",
          "version": null
        }
      };

      expect(primo.getUnpaywallArticlePDFUrl(response)).toEqual("https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472");
    });

    it("should return an unpaywall article pdf url for article hosted by repository of unknown version from a trusted repository like europepmc.org", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": "e32e740fde0998433a4",
          "evidence": "oa repository (via OAI-PMH doi match)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc0",
          "pmh_id": "oai:diposit.ub.edu:2445/147225",
          "repository_institution": "Universitat de Barcelona - Dipòsit Digital de la Universitat de Barcelona",
          "updated": "2020-02-20T17:30:21.829852",
          "url": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf-do-not-use",
          "url_for_landing_page": "http://hdl.handle.net/2445/147225",
          "url_for_pdf": "https://www.europepmc.org/pmc/articles/PMC6041472",
          "version": null
        }
      };

      expect(primo.getUnpaywallArticlePDFUrl(response)).toEqual("https://www.europepmc.org/pmc/articles/PMC6041472");
    });
  });

  describe("primo model getUnpaywallArticleLinkUrl method >", function() {
    it("should return an unpaywall article link url for publishedVersion of article hosted by publisher without an article pdf url", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "oa journal (via observed oa rate)",
          "host_type": "publisher",
          "is_best": true,
          "license": null,
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2020-02-22T00:58:09.389993",
          "url": "https://doi.org/10.1098/rstb.1986.0056-do-not-use",
          "url_for_landing_page": "https://doi.org/10.1098/rstb.1986.0056",
          "url_for_pdf": null,
          "version": "publishedVersion"
        }
      };

      expect(primo.getUnpaywallArticleLinkUrl(response)).toEqual("https://doi.org/10.1098/rstb.1986.0056");
    });

    it("should return an unpaywall article link url for publishedVersion of article hosted by repository without an article pdf url", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "oa journal (via observed oa rate)",
          "host_type": "repository",
          "is_best": true,
          "license": null,
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2020-02-22T00:58:09.389993",
          "url": "https://doi.org/10.1098/rstb.1986.0056-do-not-use",
          "url_for_landing_page": "https://doi.org/10.1098/rstb.1986.0056",
          "url_for_pdf": null,
          "version": "publishedVersion"
        }
      };

      expect(primo.getUnpaywallArticleLinkUrl(response)).toEqual("https://doi.org/10.1098/rstb.1986.0056");
    });
  });

  describe("primo model getUnpaywallManuscriptArticlePDFUrl method >", function() {
    it("should return an unpaywall manuscript pdf url for acceptedVersion of article hosted by repository", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": "e32e740fde0998433a4",
          "evidence": "oa repository (via OAI-PMH doi match)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc0",
          "pmh_id": "oai:diposit.ub.edu:2445/147225",
          "repository_institution": "Universitat de Barcelona - Dipòsit Digital de la Universitat de Barcelona",
          "updated": "2020-02-20T17:30:21.829852",
          "url": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf-do-not-use",
          "url_for_landing_page": "http://hdl.handle.net/2445/147225",
          "url_for_pdf": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf",
          "version": "acceptedVersion"
        }
      };

      expect(primo.getUnpaywallManuscriptArticlePDFUrl(response)).toEqual("http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf");
    });

    it("should not return an unpaywall manuscript pdf url for article hosted by repository of unknown version from a trusted repository like nih.gov", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": "e32e740fde0998433a4",
          "evidence": "oa repository (via OAI-PMH doi match)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc0",
          "pmh_id": "oai:diposit.ub.edu:2445/147225",
          "repository_institution": "Universitat de Barcelona - Dipòsit Digital de la Universitat de Barcelona",
          "updated": "2020-02-20T17:30:21.829852",
          "url": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf-do-not-use",
          "url_for_landing_page": "http://hdl.handle.net/2445/147225",
          "url_for_pdf": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472",
          "version": null
        }
      };

      expect(primo.getUnpaywallManuscriptArticlePDFUrl(response)).toEqual(undefined);
    });

    it("should not return an unpaywall manuscript pdf url for article hosted by repository of unknown version from a trusted repository like europepmc.org", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": "e32e740fde0998433a4",
          "evidence": "oa repository (via OAI-PMH doi match)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc0",
          "pmh_id": "oai:diposit.ub.edu:2445/147225",
          "repository_institution": "Universitat de Barcelona - Dipòsit Digital de la Universitat de Barcelona",
          "updated": "2020-02-20T17:30:21.829852",
          "url": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf-do-not-use",
          "url_for_landing_page": "http://hdl.handle.net/2445/147225",
          "url_for_pdf": "https://www.europepmc.org/pmc/articles/PMC6041472",
          "version": null
        }
      };

      expect(primo.getUnpaywallManuscriptArticlePDFUrl(response)).toEqual(undefined);
    });
  });

  describe("primo model getUnpaywallManuscriptArticleLinkUrl method >", function() {
    it("should return an unpaywall manuscript article link url for acceptedVersion of article hosted by repository without an article pdf url", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "oa repository (via pmcid lookup)",
          "host_type": "repository",
          "is_best": true,
          "license": null,
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2020-02-22T01:10:19.539950",
          "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472-do-not-use",
          "url_for_landing_page": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472",
          "url_for_pdf": null,
          "version": "acceptedVersion"
        }
      };

      expect(primo.getUnpaywallManuscriptArticleLinkUrl(response)).toEqual("https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472");
    });
  });

  describe("primo model showJournalCoverImages method >", function() {
    beforeEach(function() {
      delete browzine.journalCoverImagesEnabled;
    });

    afterEach(function() {
      delete browzine.journalCoverImagesEnabled;
    });

    it("should show journal cover when configuration property is undefined or null", function() {
      expect(primo.showJournalCoverImages()).toEqual(true);
    });

    it("should show journal cover when configuration property is true", function() {
      browzine.journalCoverImagesEnabled = true;
      expect(primo.showJournalCoverImages()).toEqual(true);
    });

    it("should not journal cover link when configuration property is false", function() {
      browzine.journalCoverImagesEnabled = false;
      expect(primo.showJournalCoverImages()).toEqual(false);
    });
  });

  describe("primo model showJournalBrowZineWebLinkText method >", function() {
    beforeEach(function() {
      delete browzine.journalBrowZineWebLinkTextEnabled;
    });

    afterEach(function() {
      delete browzine.journalBrowZineWebLinkTextEnabled;
    });

    it("should show issue link when configuration property is undefined or null", function() {
      expect(primo.showJournalBrowZineWebLinkText()).toEqual(true);
    });

    it("should show issue link when configuration property is true", function() {
      browzine.journalBrowZineWebLinkTextEnabled = true;
      expect(primo.showJournalBrowZineWebLinkText()).toEqual(true);
    });

    it("should not show issue link when configuration property is false", function() {
      browzine.journalBrowZineWebLinkTextEnabled = false;
      expect(primo.showJournalBrowZineWebLinkText()).toEqual(false);
    });
  });

  describe("primo model showArticleBrowZineWebLinkText method >", function() {
    beforeEach(function() {
      delete browzine.articleBrowZineWebLinkTextEnabled;
    });

    afterEach(function() {
      delete browzine.articleBrowZineWebLinkTextEnabled;
    });

    it("should show article in context link when configuration property is undefined or null", function() {
      expect(primo.showArticleBrowZineWebLinkText()).toEqual(true);
    });

    it("should show article in context link when configuration property is true", function() {
      browzine.articleBrowZineWebLinkTextEnabled = true;
      expect(primo.showArticleBrowZineWebLinkText()).toEqual(true);
    });

    it("should not show article in context link when configuration property is false", function() {
      browzine.articleBrowZineWebLinkTextEnabled = false;
      expect(primo.showArticleBrowZineWebLinkText()).toEqual(false);
    });
  });

  describe("primo model showDirectToPDFLink method >", function() {
    beforeEach(function() {
      delete browzine.articlePDFDownloadLinkEnabled;
      delete browzine.primoArticlePDFDownloadLinkEnabled;
    });

    afterEach(function() {
      delete browzine.articlePDFDownloadLinkEnabled;
      delete browzine.primoArticlePDFDownloadLinkEnabled;
    });

    it("should show direct to pdf link when configuration property is undefined or null", function() {
      expect(primo.showDirectToPDFLink()).toEqual(true);
    });

    it("should show direct to pdf link when configuration property is true", function() {
      browzine.articlePDFDownloadLinkEnabled = true;
      expect(primo.showDirectToPDFLink()).toEqual(true);
    });

    it("should hide direct to pdf link when configuration property is false", function() {
      browzine.articlePDFDownloadLinkEnabled = false;
      expect(primo.showDirectToPDFLink()).toEqual(false);
    });

    it("should show direct to pdf link when the platform prefixed configuration property is true", function() {
      browzine.primoArticlePDFDownloadLinkEnabled = true;
      expect(primo.showDirectToPDFLink()).toEqual(true);
    });
  });

  describe("primo model showArticleLink method >", function() {
    beforeEach(function() {
      delete browzine.articleLinkEnabled;
    });

    afterEach(function() {
      delete browzine.articleLinkEnabled;
    });

    it("should show article link by default when configuration property is undefined or null", function() {
      expect(primo.showArticleLink()).toEqual(true);
    });

    it("should show article link when configuration property is true", function() {
      browzine.articleLinkEnabled = true;
      expect(primo.showArticleLink()).toEqual(true);
    });

    it("should hide article link when configuration property is false", function() {
      browzine.articleLinkEnabled = false;
      expect(primo.showArticleLink()).toEqual(false);
    });
  });

  describe("primo model showPrintRecords method >", function() {
    beforeEach(function() {
      delete browzine.printRecordsIntegrationEnabled;
    });

    afterEach(function() {
      delete browzine.printRecordsIntegrationEnabled;
    });

    it("should enhance print records when configuration property is undefined or null", function() {
      expect(primo.showPrintRecords()).toEqual(true);
    });

    it("should enhance print records when configuration property is true", function() {
      browzine.printRecordsIntegrationEnabled = true;
      expect(primo.showPrintRecords()).toEqual(true);
    });

    it("should not enhance print records when configuration property is false", function() {
      browzine.printRecordsIntegrationEnabled = false;
      expect(primo.showPrintRecords()).toEqual(false);
    });
  });

  describe("primo model showRetractionWatch method >", function() {
    beforeEach(function() {
      delete browzine.articleRetractionWatchEnabled;
    });

    afterEach(function() {
      delete browzine.articleRetractionWatchEnabled;
    });

    it("should enable retraction watch when configuration property is undefined", function() {
      delete browzine.articleRetractionWatchEnabled;
      expect(primo.showRetractionWatch()).toEqual(true);
    });

    it("should enable retraction watch when configuration property is null", function() {
      browzine.articleRetractionWatchEnabled = null;
      expect(primo.showRetractionWatch()).toEqual(true);
    });

    it("should enable retraction watch when configuration property is true", function() {
      browzine.articleRetractionWatchEnabled = true;
      expect(primo.showRetractionWatch()).toEqual(true);
    });

    it("should disable retraction watch when configuration property is false", function() {
      browzine.articleRetractionWatchEnabled = false;
      expect(primo.showRetractionWatch()).toEqual(false);
    });
  });

  describe("primo model showExpressionOfConcern method >", function() {
    beforeEach(function() {
      delete browzine.articleExpressionOfConcernEnabled;
    });

    afterEach(function() {
      delete browzine.articleExpressionOfConcernEnabled;
    });

    it("should enable expression of concern when configuration property is undefined", function() {
      delete browzine.articleExpressionOfConcernEnabled;
      expect(primo.showExpressionOfConcern()).toEqual(true);
    });

    it("should enable expression of concern when configuration property is null", function() {
      browzine.articleExpressionOfConcernEnabled = null;
      expect(primo.showExpressionOfConcern()).toEqual(true);
    });

    it("should enable expression of concern when configuration property is true", function() {
      browzine.articleExpressionOfConcernEnabled = true;
      expect(primo.showExpressionOfConcern()).toEqual(true);
    });

    it("should disable expression of concern when configuration property is false", function() {
      browzine.articleExpressionOfConcernEnabled = false;
      expect(primo.showExpressionOfConcern()).toEqual(false);
    });
  });

  describe("primo model showProblematicJournal method >", function() {
    beforeEach(function() {
      delete browzine.problematicJournalEnabled;
    });

    afterEach(function() {
      delete browzine.problematicJournalEnabled;
    });

    it("should enable problematic journals when configuration property is undefined", function() {
      delete browzine.problematicJournalEnabled;
      expect(primo.showProblematicJournal()).toEqual(true);
    });

    it("should enable problematic journals when configuration property is null", function() {
      browzine.problematicJournalEnabled = null;
      expect(primo.showProblematicJournal()).toEqual(true);
    });

    it("should enable problematic journals when configuration property is true", function() {
      browzine.problematicJournalEnabled = true;
      expect(primo.showProblematicJournal()).toEqual(true);
    });

    it("should disable problematic journals when configuration property is false", function() {
      browzine.problematicJournalEnabled = false;
      expect(primo.showProblematicJournal()).toEqual(false);
    });
  });

  describe("primo model showDocumentDeliveryFulfillment method >", function() {
    beforeEach(function() {
      delete browzine.documentDeliveryFulfillmentEnabled;
    });

    afterEach(function() {
      delete browzine.documentDeliveryFulfillmentEnabled;
    });

    it("should enable document delivery fulfillment when configuration property is undefined", function() {
      delete browzine.documentDeliveryFulfillmentEnabled;
      expect(primo.showDocumentDeliveryFulfillment()).toEqual(true);
    });

    it("should enable document delivery fulfillment when configuration property is null", function() {
      browzine.documentDeliveryFulfillmentEnabled = null;
      expect(primo.showDocumentDeliveryFulfillment()).toEqual(true);
    });

    it("should enable document delivery fulfillment when configuration property is true", function() {
      browzine.documentDeliveryFulfillmentEnabled = true;
      expect(primo.showDocumentDeliveryFulfillment()).toEqual(true);
    });

    it("should disable document delivery fulfillment when configuration property is false", function() {
      browzine.documentDeliveryFulfillmentEnabled = false;
      expect(primo.showDocumentDeliveryFulfillment()).toEqual(false);
    });
  });


  describe("primo model showFormatChoice method >", function() {
    beforeEach(function() {
      delete browzine.showFormatChoice;
    });

    afterEach(function() {
      delete browzine.showFormatChoice;
    });

    it("should disable format choice when configuration property is undefined", function() {
      delete browzine.showFormatChoice;
      expect(primo.showFormatChoice()).toEqual(false);
    });

    it("should disable format choice when configuration property is null", function() {
      browzine.showFormatChoice = null;
      expect(primo.showFormatChoice()).toEqual(false);
    });

    it("should enable format choice when configuration property is true", function() {
      browzine.showFormatChoice = true;
      expect(primo.showFormatChoice()).toEqual(true);
    });

    it("should disable format choice when configuration property is false", function() {
      browzine.showFormatChoice = false;
      expect(primo.showFormatChoice()).toEqual(false);
    });
  });

  describe("primo model showLinkResolverLink method >", function() {
    beforeEach(function() {
      delete browzine.showLinkResolverLink;
    });

    afterEach(function() {
      delete browzine.showLinkResolverLink;
    });

    it("should enable link resolver link when configuration property is undefined", function() {
      delete browzine.showLinkResolverLink;
      expect(primo.showLinkResolverLink()).toEqual(true);
    });

    it("should enable link resolver link when configuration property is null", function() {
      browzine.showLinkResolverLink = null;
      expect(primo.showLinkResolverLink()).toEqual(true);
    });

    it("should enable link resolver link when configuration property is true", function() {
      browzine.showLinkResolverLink = true;
      expect(primo.showLinkResolverLink()).toEqual(true);
    });

    it("should disable link resolver link when configuration property is false", function() {
      browzine.showLinkResolverLink = false;
      expect(primo.showLinkResolverLink()).toEqual(false);
    });
  });

  describe("primo model enableLinkOptimizer method >", function() {
    beforeEach(function() {
      delete browzine.enableLinkOptimizer;
    });

    afterEach(function() {
      delete browzine.enableLinkOptimizer;
    });

    it("should enable link optimizer when configuration property is undefined", function() {
      delete browzine.enableLinkOptimizer;
      expect(primo.enableLinkOptimizer()).toEqual(true);
    });

    it("should enable link optimizer when configuration property is null", function() {
      browzine.enableLinkOptimizer = null;
      expect(primo.enableLinkOptimizer()).toEqual(true);
    });

    it("should enable link optimizer when configuration property is true", function() {
      browzine.enableLinkOptimizer = true;
      expect(primo.enableLinkOptimizer()).toEqual(true);
    });

    it("should disable link optimizer when configuration property is false", function() {
      browzine.enableLinkOptimizer = false;
      expect(primo.enableLinkOptimizer()).toEqual(false);
    });
  });

  describe("primo model isFiltered method >", function() {
    beforeEach(function() {
      delete browzine.printRecordsIntegrationEnabled;
    });

    afterEach(function() {
      delete browzine.printRecordsIntegrationEnabled;
    });

    it("should not filter electronic records when print records configuration property is undefined or null", function() {
      var scope = {
        result: {
          delivery: {
            deliveryCategory: ["Alma-E"]
          }
        }
      };

      expect(primo.isFiltered(scope)).toEqual(false);
    });

    it("should not filter electronic records when print records configuration property is true", function() {
      var scope = {
        result: {
          delivery: {
            deliveryCategory: ["Alma-E"]
          }
        }
      };
      browzine.printRecordsIntegrationEnabled = true;
      expect(primo.isFiltered(scope)).toEqual(false);
    });

    it("should not filter electronic records when print records configuration property is false", function() {
      var scope = {
        result: {
          delivery: {
            deliveryCategory: ["Alma-E"]
          }
        }
      };
      browzine.printRecordsIntegrationEnabled = false;
      expect(primo.isFiltered(scope)).toEqual(false);
    });

    it("should not filter print records when print records configuration property is undefined or null", function() {
      var scope = {
        result: {
          delivery: {
            deliveryCategory: ["Alma-P"]
          }
        }
      };

      expect(primo.isFiltered(scope)).toEqual(false);
    });

    it("should not filter print records when print records configuration property is true", function() {
      var scope = {
        result: {
          delivery: {
            deliveryCategory: ["Alma-P"]
          }
        }
      };
      browzine.printRecordsIntegrationEnabled = true;
      expect(primo.isFiltered(scope)).toEqual(false);
    });

    it("should filter print records when print records configuration property is false", function() {
      var scope = {
        result: {
          delivery: {
            deliveryCategory: ["Alma-P"]
          }
        }
      };
      browzine.printRecordsIntegrationEnabled = false;
      expect(primo.isFiltered(scope)).toEqual(true);
    });

    it("should not filter print records when deliveryCategory is empty", function() {
      var scope = {
        result: {
          delivery: {
            deliveryCategory: []
          }
        }
      };
      browzine.printRecordsIntegrationEnabled = true;
      expect(primo.isFiltered(scope)).toEqual(false);
    });

    it("should not filter print records when deliveryCategory is not present", function() {
      var scope = {
        result: {
          delivery: {}
        }
      };
      browzine.printRecordsIntegrationEnabled = true;
      expect(primo.isFiltered(scope)).toEqual(false);
    });
  });

  describe("primo model transition method >", function() {
    it("should open browzine links in a new window", function() {
      spyOn(window, "open");

      primo.transition({
        preventDefault: function() {},
        stopPropagation: function() {}
      }, {
        href: "https://develop.browzine.com/libraries/XXX/articles/55134408/full-text-file",
        target: "_blank"
      });

      expect(window.open).toHaveBeenCalledWith("https://develop.browzine.com/libraries/XXX/articles/55134408/full-text-file", "_blank");
    });
  });

  describe("primo model directToPDFTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articlePDFDownloadLinkText;
      delete browzine.primoArticlePDFDownloadLinkText;

      delete browzine.articleRetractionWatchText;
      delete browzine.articleExpressionOfConcernText;
    });

    afterEach(function() {
      delete browzine.articlePDFDownloadLinkText;
      delete browzine.primoArticlePDFDownloadLinkText;

      delete browzine.articleRetractionWatchText;
      delete browzine.articleExpressionOfConcernText;
    });

    it("should build a direct to pdf template for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var directToPDFUrl = primo.getDirectToPDFUrl(scope, data);
      var template = primo.directToPDFTemplate(directToPDFUrl);

      expect(data).toBeDefined();
      expect(directToPDFUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='browzine-direct-to-pdf-link' href='https://develop.browzine.com/libraries/XXX/articles/55134408/full-text-file' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-pdf-icon' data-icon='pdf-download' viewBox='0 0 384 512' width='12' height='16' fill='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 4.5px;'><path d='M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zm-22.6 22.7c2.1 2.1 3.5 4.6 4.2 7.4H256V32.5c2.8.7 5.3 2.1 7.4 4.2l83.9 83.9zM336 480H48c-8.8 0-16-7.2-16-16V48c0-8.8 7.2-16 16-16h176v104c0 13.3 10.7 24 24 24h104v304c0 8.8-7.2 16-16 16zm-22-171.2c-13.5-13.3-55-9.2-73.7-6.7-21.2-12.8-35.2-30.4-45.1-56.6 4.3-18 12-47.2 6.4-64.9-4.4-28.1-39.7-24.7-44.6-6.8-5 18.3-.3 44.4 8.4 77.8-11.9 28.4-29.7 66.9-42.1 88.6-20.8 10.7-54.1 29.3-58.8 52.4-3.5 16.8 22.9 39.4 53.1 6.4 9.1-9.9 19.3-24.8 31.3-45.5 26.7-8.8 56.1-19.8 82-24 21.9 12 47.6 19.9 64.6 19.9 27.7.1 28.9-30.2 18.5-40.6zm-229.2 89c5.9-15.9 28.6-34.4 35.5-40.8-22.1 35.3-35.5 41.5-35.5 40.8zM180 175.5c8.7 0 7.8 37.5 2.1 47.6-5.2-16.3-5-47.6-2.1-47.6zm-28.4 159.3c11.3-19.8 21-43.2 28.8-63.7 9.7 17.7 22.1 31.7 35.1 41.5-24.3 4.7-45.4 15.1-63.9 22.2zm153.4-5.9s-5.8 7-43.5-9.1c41-3 47.7 6.4 43.5 9.1z'/></svg> <span class='browzine-web-link-text'>Download PDF</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Download PDF");
      expect(template).toContain("https://develop.browzine.com/libraries/XXX/articles/55134408/full-text-file");
      expect(template).toContain("data-icon='pdf-download'");
    });

    it("should apply the articlePDFDownloadLinkText config property", function() {
      browzine.articlePDFDownloadLinkText = "Download PDF";

      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var directToPDFUrl = primo.getDirectToPDFUrl(scope, data);
      var template = primo.directToPDFTemplate(directToPDFUrl);

      expect(template).toContain("Download PDF");
    });

    it("should apply the primoArticlePDFDownloadLinkText config property", function() {
      browzine.primoArticlePDFDownloadLinkText = "Download PDF Now";

      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var directToPDFUrl = primo.getDirectToPDFUrl(scope, data);
      var template = primo.directToPDFTemplate(directToPDFUrl);

      expect(template).toContain("Download PDF Now");
    });


    it("should build a direct to pdf template for article search results when retraction notice available and retraction watch enabled", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var directToPDFUrl = primo.getDirectToPDFUrl(scope, data);
      var articleRetractionUrl = primo.getArticleRetractionUrl(scope, data);
      var template = primo.directToPDFTemplate(directToPDFUrl, articleRetractionUrl);

      expect(data).toBeDefined();
      expect(directToPDFUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='browzine-direct-to-pdf-link' href='https://develop.libkey.io/libraries/1252/10.1155/2019/5730746' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-pdf-icon' data-icon='retraction-watch' viewBox='0 0 576 512' width='15' height='16' fill='#EB0000' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 1.5px;'><path d='M248.747 204.705l6.588 112c.373 6.343 5.626 11.295 11.979 11.295h41.37a12 12 0 0 0 11.979-11.295l6.588-112c.405-6.893-5.075-12.705-11.979-12.705h-54.547c-6.903 0-12.383 5.812-11.978 12.705zM330 384c0 23.196-18.804 42-42 42s-42-18.804-42-42 18.804-42 42-42 42 18.804 42 42zm-.423-360.015c-18.433-31.951-64.687-32.009-83.154 0L6.477 440.013C-11.945 471.946 11.118 512 48.054 512H527.94c36.865 0 60.035-39.993 41.577-71.987L329.577 23.985zM53.191 455.002L282.803 57.008c2.309-4.002 8.085-4.002 10.394 0l229.612 397.993c2.308 4-.579 8.998-5.197 8.998H58.388c-4.617.001-7.504-4.997-5.197-8.997z'></path></svg> <span class='browzine-web-link-text'>Retracted Article</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Retracted Article");
      expect(template).toContain("https://develop.libkey.io/libraries/1252/10.1155/2019/5730746");
      expect(template).toContain("data-icon='retraction-watch'");
    });

    it("should apply the articleRetractionWatchText config property when retraction notice available and retraction watch enabled", function() {
      browzine.articleRetractionWatchText = "Retracted Article PDF";

      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var directToPDFUrl = primo.getDirectToPDFUrl(scope, data);
      var articleRetractionUrl = primo.getArticleRetractionUrl(scope, data);
      var template = primo.directToPDFTemplate(directToPDFUrl, articleRetractionUrl);

      expect(template).toContain("Retracted Article PDF");
    });

    it("should build a direct to pdf template for article search results when eoc available and expression of concern enabled", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0020-7136"],
              doi: ["10.1002/ijc.25451"]
            }
          }
        }
      };

      var data = primo.getData(eocArticleResponse);
      var directToPDFUrl = primo.getDirectToPDFUrl(scope, data);
      var articleRetractionUrl = primo.getArticleRetractionUrl(scope, data);
      var articleEOCUrl = primo.getArticleEOCNoticeUrl(scope, data);
      var template = primo.directToPDFTemplate(directToPDFUrl, articleRetractionUrl, articleEOCUrl);

      expect(data).toBeDefined();
      expect(directToPDFUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='browzine-direct-to-pdf-link' href='https://develop.libkey.io/libraries/XXXX/10.1002/ijc.25451' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-pdf-icon' data-icon='retraction-watch' viewBox='0 0 576 512' width='15' height='16' fill='#EB0000' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 1.5px;'><path d='M248.747 204.705l6.588 112c.373 6.343 5.626 11.295 11.979 11.295h41.37a12 12 0 0 0 11.979-11.295l6.588-112c.405-6.893-5.075-12.705-11.979-12.705h-54.547c-6.903 0-12.383 5.812-11.978 12.705zM330 384c0 23.196-18.804 42-42 42s-42-18.804-42-42 18.804-42 42-42 42 18.804 42 42zm-.423-360.015c-18.433-31.951-64.687-32.009-83.154 0L6.477 440.013C-11.945 471.946 11.118 512 48.054 512H527.94c36.865 0 60.035-39.993 41.577-71.987L329.577 23.985zM53.191 455.002L282.803 57.008c2.309-4.002 8.085-4.002 10.394 0l229.612 397.993c2.308 4-.579 8.998-5.197 8.998H58.388c-4.617.001-7.504-4.997-5.197-8.997z'></path></svg> <span class='browzine-web-link-text'>Expression of Concern</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Expression of Concern");
      expect(template).toContain("https://develop.libkey.io/libraries/XXXX/10.1002/ijc.25451");
      expect(template).toContain("data-icon='retraction-watch'");
    });

    it("should apply the articleExpressionOfConcernText config property when eoc notice available and eoc enabled", function() {
      browzine.articleExpressionOfConcernText = "An area of grave concern";

      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0020-7136"],
              doi: ["10.1002/ijc.25451"]
            }
          }
        }
      };

      var data = primo.getData(eocArticleResponse);
      var directToPDFUrl = primo.getDirectToPDFUrl(scope, data);
      var articleRetractionUrl = primo.getArticleRetractionUrl(scope, data);
      var articleEOCUrl = primo.getArticleEOCNoticeUrl(scope, data);
      var template = primo.directToPDFTemplate(directToPDFUrl, articleRetractionUrl, articleEOCUrl);

      expect(template).toContain("An area of grave concern");
    });
  });

  describe("primo model articleLinkTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articleLinkEnabled;
      delete browzine.articleLinkText;
    });

    afterEach(function() {
      delete browzine.articleLinkEnabled;
      delete browzine.articleLinkText;
    });

    it("should build an article link template for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var articleLinkUrl = primo.getArticleLinkUrl(scope, data);
      var template = primo.articleLinkTemplate(articleLinkUrl);

      expect(data).toBeDefined();
      expect(articleLinkUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='browzine-article-link' href='https://develop.browzine.com/libraries/XXX/articles/55134408' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-article-link-icon' data-icon='article-link' viewBox='0 0 384 512' width='12' height='16' fill='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 4.5px;'><path d='M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zm-22.6 22.7c2.1 2.1 3.5 4.6 4.2 7.4H256V32.5c2.8.7 5.3 2.1 7.4 4.2l83.9 83.9zM336 480H48c-8.8 0-16-7.2-16-16V48c0-8.8 7.2-16 16-16h176v104c0 13.3 10.7 24 24 24h104v304c0 8.8-7.2 16-16 16zm-48-244v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm0 64v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm0 64v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12z'></path></svg> <span class='browzine-article-link-text'>Read Article</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Read Article");
      expect(template).toContain("https://develop.browzine.com/libraries/XXX/articles/55134408");
      expect(template).toContain("data-icon='article-link'");
    });

    it("should apply the articleLinkText config property", function() {
      browzine.articleLinkText = "Read Article";

      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var articleLinkUrl = primo.getArticleLinkUrl(scope, data);
      var template = primo.articleLinkTemplate(articleLinkUrl);

      expect(template).toContain("Read Article");
    });
  });

  describe("primo model retractionWatchLinkTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articleRetractionWatchEnabled;
      delete browzine.articleRetractionWatchText;
    });

    afterEach(function() {
      delete browzine.articleRetractionWatchEnabled;
      delete browzine.articleRetractionWatchText;
    });

    it("should build a retraction watch template for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var articleRetractionUrl = primo.getArticleRetractionUrl(scope, data);
      var template = primo.retractionWatchLinkTemplate(articleRetractionUrl);

      expect(data).toBeDefined();
      expect(articleRetractionUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='browzine-article-link' href='https://develop.libkey.io/libraries/1252/10.1155/2019/5730746' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-article-link-icon' data-icon='retraction-watch' viewBox='0 0 576 512' width='15' height='16' fill='#EB0000' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 1.5px;'><path d='M248.747 204.705l6.588 112c.373 6.343 5.626 11.295 11.979 11.295h41.37a12 12 0 0 0 11.979-11.295l6.588-112c.405-6.893-5.075-12.705-11.979-12.705h-54.547c-6.903 0-12.383 5.812-11.978 12.705zM330 384c0 23.196-18.804 42-42 42s-42-18.804-42-42 18.804-42 42-42 42 18.804 42 42zm-.423-360.015c-18.433-31.951-64.687-32.009-83.154 0L6.477 440.013C-11.945 471.946 11.118 512 48.054 512H527.94c36.865 0 60.035-39.993 41.577-71.987L329.577 23.985zM53.191 455.002L282.803 57.008c2.309-4.002 8.085-4.002 10.394 0l229.612 397.993c2.308 4-.579 8.998-5.197 8.998H58.388c-4.617.001-7.504-4.997-5.197-8.997z'></path></svg> <span class='browzine-article-link-text'>Retracted Article</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Retracted Article");
      expect(template).toContain("https://develop.libkey.io/libraries/1252/10.1155/2019/5730746");
      expect(template).toContain("data-icon='retraction-watch'");
    });

    it("should apply the articleRetractionWatchText config property", function() {
      browzine.articleRetractionWatchText = "Retracted Article (DO NOT REFERENCE)";

      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var articleRetractionUrl = primo.getArticleRetractionUrl(scope, data);
      var template = primo.retractionWatchLinkTemplate(articleRetractionUrl);

      expect(template).toContain("Retracted Article (DO NOT REFERENCE)");
    });
  });

  describe("primo model problematicJournalNoticeLinkTemplate method >", function () {
    afterEach(function () {
      delete browzine.problematicJournalText;
    });

    it("should build a problematic journal notice template", function () {
      var template = primo.problematicJournalNoticeLinkTemplate("https://develop.libkey.io/libraries/XXXX/journals/10292/problematic");

      expect(template).toContain("Problematic Journal");
      expect(template).toContain("href='https://develop.libkey.io/libraries/XXXX/journals/10292/problematic'");
      expect(template).toContain("data-icon='retraction-watch'");
      expect(template).toContain("target='_blank'");
    });

    it("should apply the problematicJournalText config property", function () {
      browzine.problematicJournalText = "Perhaps this is a Problematic Journal";

      var template = primo.problematicJournalNoticeLinkTemplate("https://develop.libkey.io/libraries/XXXX/journals/10292/problematic");

      expect(template).toContain("Perhaps this is a Problematic Journal");
    });
  });

  describe("primo model eocLinkTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articleExpressionOfConcernEnabled;
      delete browzine.articleExpressionOfConcernText;
    });

    afterEach(function() {
      delete browzine.articleExpressionOfConcernEnabled;
      delete browzine.articleExpressionOfConcernText;
    });

    it("should build an expression of concern template for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0020-7136"],
              doi: ["10.1002/ijc.25451"]
            }
          }
        }
      };

      var data = primo.getData(eocArticleResponse);
      var articleEocNoticeUrl = primo.getArticleEOCNoticeUrl(scope, data)
      var template = primo.eocLinkTemplate(articleEocNoticeUrl);

      expect(data).toBeDefined();
      expect(articleEocNoticeUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='browzine-article-link' href='https://develop.libkey.io/libraries/XXXX/10.1002/ijc.25451' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-article-link-icon' data-icon='retraction-watch' viewBox='0 0 576 512' width='15' height='16' fill='#EB0000' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 1.5px;'><path d='M248.747 204.705l6.588 112c.373 6.343 5.626 11.295 11.979 11.295h41.37a12 12 0 0 0 11.979-11.295l6.588-112c.405-6.893-5.075-12.705-11.979-12.705h-54.547c-6.903 0-12.383 5.812-11.978 12.705zM330 384c0 23.196-18.804 42-42 42s-42-18.804-42-42 18.804-42 42-42 42 18.804 42 42zm-.423-360.015c-18.433-31.951-64.687-32.009-83.154 0L6.477 440.013C-11.945 471.946 11.118 512 48.054 512H527.94c36.865 0 60.035-39.993 41.577-71.987L329.577 23.985zM53.191 455.002L282.803 57.008c2.309-4.002 8.085-4.002 10.394 0l229.612 397.993c2.308 4-.579 8.998-5.197 8.998H58.388c-4.617.001-7.504-4.997-5.197-8.997z'></path></svg> <span class='browzine-article-link-text'>Expression of Concern</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Expression of Concern");
      expect(template).toContain("https://develop.libkey.io/libraries/XXXX/10.1002/ijc.25451");
      expect(template).toContain("data-icon='retraction-watch'");
    });

    it("should apply the articleExpressionOfConcernText config property", function() {
      browzine.articleExpressionOfConcernText = "Expression of Concern (Proceed with Caution)";

      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0020-7136"],
              doi: ["10.1002/ijc.25451"]
            }
          }
        }
      };

      var data = primo.getData(eocArticleResponse);
      var articleEocNoticeUrl = primo.getArticleEOCNoticeUrl(scope, data)
      var template = primo.eocLinkTemplate(articleEocNoticeUrl);

      expect(template).toContain("Expression of Concern (Proceed with Caution)");
    });
  });

  describe("primo model browzineWebLinkTemplate method >", function() {
    it("should build an enhancement template for journal search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["journal"]
            },

            addata: {
              issn: ["0096-6762", "0028-4793", "0020-7136"]
            }
          }
        }
      };

      journalResponse.data[1].browzineEnabled = false;
      var data = primo.getData(journalResponse);
      var browzineWebLink = primo.getBrowZineWebLink(data);
      var template = primo.browzineWebLinkTemplate(scope, browzineWebLink);

      expect(data).toBeDefined();
      expect(browzineWebLink).toBeDefined();
      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em;'><a class='browzine-web-link' href='https://browzine.com/libraries/XXX/journals/10292' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-book-icon' data-icon='open-book' viewBox='0 0 465 465' width='15' height='15' fill='#aaaaaa' stroke='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -2px; margin-right: 2.5px;'><g><path d='M240,356.071V132.12c0-4.143-3.357-7.5-7.5-7.5s-7.5,3.357-7.5,7.5v223.951c0,4.143,3.357,7.5,7.5,7.5 S240,360.214,240,356.071z' stroke-width='12.5'/><path d='M457.5,75.782c-15.856,0-35.614-6.842-56.533-14.085c-26.492-9.174-56.521-19.571-87.663-19.571 c-36.035,0-58.019,15.791-70.115,29.038c-4.524,4.956-8.03,9.922-10.688,14.327c-2.658-4.405-6.164-9.371-10.688-14.327 c-12.097-13.247-34.08-29.038-70.115-29.038c-31.143,0-61.171,10.397-87.663,19.571C43.114,68.94,23.356,75.782,7.5,75.782 c-4.143,0-7.5,3.357-7.5,7.5v302.092c0,4.143,3.357,7.5,7.5,7.5c18.38,0,39.297-7.243,61.441-14.911 c25.375-8.786,54.136-18.745,82.755-18.745c24.54,0,44.403,8.126,59.038,24.152c2.792,3.058,7.537,3.273,10.596,0.48 s3.273-7.537,0.48-10.596c-12.097-13.246-34.08-29.037-70.114-29.037c-31.143,0-61.171,10.397-87.663,19.571 C46.298,369.931,29.396,375.782,15,377.422V90.41c16.491-1.571,34.755-7.896,53.941-14.539 c25.375-8.786,54.136-18.745,82.755-18.745c57.881,0,73.025,45.962,73.634,47.894c0.968,3.148,3.876,5.298,7.17,5.298 s6.202-2.149,7.17-5.298c0.146-0.479,15.383-47.894,73.634-47.894c28.619,0,57.38,9.959,82.755,18.745 c19.187,6.644,37.45,12.968,53.941,14.539v287.012c-14.396-1.64-31.298-7.491-49.033-13.633 c-26.492-9.174-56.521-19.571-87.663-19.571c-36.036,0-58.02,15.791-70.115,29.038c-2.793,3.06-2.578,7.803,0.48,10.596 c3.06,2.793,7.804,2.578,10.596-0.48c14.635-16.027,34.498-24.153,59.039-24.153c28.619,0,57.38,9.959,82.755,18.745 c22.145,7.668,43.062,14.911,61.441,14.911c4.143,0,7.5-3.357,7.5-7.5V83.282C465,79.14,461.643,75.782,457.5,75.782z' stroke-width='12.5'/><path d='M457.5,407.874c-15.856,0-35.614-6.842-56.533-14.085c-26.492-9.174-56.521-19.571-87.663-19.571 c-33.843,0-55.291,13.928-67.796,26.596l-26.017-0.001c-12.505-12.668-33.954-26.595-67.795-26.595 c-31.143,0-61.171,10.397-87.663,19.571c-20.919,7.243-40.677,14.085-56.533,14.085c-4.143,0-7.5,3.357-7.5,7.5s3.357,7.5,7.5,7.5 c18.38,0,39.297-7.243,61.441-14.911c25.375-8.786,54.136-18.745,82.755-18.745c24.54,0,44.403,8.126,59.038,24.152 c1.421,1.556,3.431,2.442,5.538,2.442l32.454,0.001c2.107,0,4.117-0.887,5.538-2.442c14.635-16.027,34.498-24.153,59.039-24.153 c28.619,0,57.38,9.959,82.755,18.745c22.145,7.668,43.062,14.911,61.441,14.911c4.143,0,7.5-3.357,7.5-7.5 S461.643,407.874,457.5,407.874z' stroke-width='12.5'/></g></svg> <span class='browzine-web-link-text'>View Journal Contents</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");
      expect(template).toContain("View Journal Contents");
      expect(template).toContain("https://browzine.com/libraries/XXX/journals/10292");
      expect(template).toContain("data-icon='open-book'");
    });

    it("should build an enhancement template for article search results", function() {
      var scope = {
        result: {
          pnx: {
            display: {
              type: ["article"]
            },

            addata: {
              issn: ["0028-4793"],
              doi: ["10.1136/bmj.h2575"]
            }
          }
        }
      };

      var data = primo.getData(articleResponse);
      var browzineWebLink = primo.getBrowZineWebLink(data);
      var template = primo.browzineWebLinkTemplate(scope, browzineWebLink);

      expect(data).toBeDefined();
      expect(browzineWebLink).toBeDefined();
      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em;'><a class='browzine-web-link' href='https://browzine.com/libraries/XXX/journals/18126/issues/7764583?showArticleInContext=doi:10.1136/bmj.h2575' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-book-icon' data-icon='open-book' viewBox='0 0 465 465' width='15' height='15' fill='#aaaaaa' stroke='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -2px; margin-right: 2.5px;'><g><path d='M240,356.071V132.12c0-4.143-3.357-7.5-7.5-7.5s-7.5,3.357-7.5,7.5v223.951c0,4.143,3.357,7.5,7.5,7.5 S240,360.214,240,356.071z' stroke-width='12.5'/><path d='M457.5,75.782c-15.856,0-35.614-6.842-56.533-14.085c-26.492-9.174-56.521-19.571-87.663-19.571 c-36.035,0-58.019,15.791-70.115,29.038c-4.524,4.956-8.03,9.922-10.688,14.327c-2.658-4.405-6.164-9.371-10.688-14.327 c-12.097-13.247-34.08-29.038-70.115-29.038c-31.143,0-61.171,10.397-87.663,19.571C43.114,68.94,23.356,75.782,7.5,75.782 c-4.143,0-7.5,3.357-7.5,7.5v302.092c0,4.143,3.357,7.5,7.5,7.5c18.38,0,39.297-7.243,61.441-14.911 c25.375-8.786,54.136-18.745,82.755-18.745c24.54,0,44.403,8.126,59.038,24.152c2.792,3.058,7.537,3.273,10.596,0.48 s3.273-7.537,0.48-10.596c-12.097-13.246-34.08-29.037-70.114-29.037c-31.143,0-61.171,10.397-87.663,19.571 C46.298,369.931,29.396,375.782,15,377.422V90.41c16.491-1.571,34.755-7.896,53.941-14.539 c25.375-8.786,54.136-18.745,82.755-18.745c57.881,0,73.025,45.962,73.634,47.894c0.968,3.148,3.876,5.298,7.17,5.298 s6.202-2.149,7.17-5.298c0.146-0.479,15.383-47.894,73.634-47.894c28.619,0,57.38,9.959,82.755,18.745 c19.187,6.644,37.45,12.968,53.941,14.539v287.012c-14.396-1.64-31.298-7.491-49.033-13.633 c-26.492-9.174-56.521-19.571-87.663-19.571c-36.036,0-58.02,15.791-70.115,29.038c-2.793,3.06-2.578,7.803,0.48,10.596 c3.06,2.793,7.804,2.578,10.596-0.48c14.635-16.027,34.498-24.153,59.039-24.153c28.619,0,57.38,9.959,82.755,18.745 c22.145,7.668,43.062,14.911,61.441,14.911c4.143,0,7.5-3.357,7.5-7.5V83.282C465,79.14,461.643,75.782,457.5,75.782z' stroke-width='12.5'/><path d='M457.5,407.874c-15.856,0-35.614-6.842-56.533-14.085c-26.492-9.174-56.521-19.571-87.663-19.571 c-33.843,0-55.291,13.928-67.796,26.596l-26.017-0.001c-12.505-12.668-33.954-26.595-67.795-26.595 c-31.143,0-61.171,10.397-87.663,19.571c-20.919,7.243-40.677,14.085-56.533,14.085c-4.143,0-7.5,3.357-7.5,7.5s3.357,7.5,7.5,7.5 c18.38,0,39.297-7.243,61.441-14.911c25.375-8.786,54.136-18.745,82.755-18.745c24.54,0,44.403,8.126,59.038,24.152 c1.421,1.556,3.431,2.442,5.538,2.442l32.454,0.001c2.107,0,4.117-0.887,5.538-2.442c14.635-16.027,34.498-24.153,59.039-24.153 c28.619,0,57.38,9.959,82.755,18.745c22.145,7.668,43.062,14.911,61.441,14.911c4.143,0,7.5-3.357,7.5-7.5 S461.643,407.874,457.5,407.874z' stroke-width='12.5'/></g></svg> <span class='browzine-web-link-text'>View Issue Contents</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");
      expect(template).toContain("View Issue Contents");
      expect(template).toContain("https://browzine.com/libraries/XXX/journals/18126/issues/7764583?showArticleInContext=doi:10.1136/bmj.h2575");
      expect(template).toContain("data-icon='open-book'");
    });
  });

  describe("primo model unpaywallArticlePDFTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articlePDFDownloadViaUnpaywallText;
    });

    afterEach(function() {
      delete browzine.articlePDFDownloadViaUnpaywallText;
    });

    it("should build an unpaywall article pdf template", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119",
          "version": "publishedVersion"
        }
      };

      var unpaywallArticlePDFUrl = primo.getUnpaywallArticlePDFUrl(response);
      var template = primo.unpaywallArticlePDFTemplate(unpaywallArticlePDFUrl);

      expect(unpaywallArticlePDFUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='unpaywall-article-pdf-link' href='http://jaha.org.ro/index.php/JAHA/article/download/142/119' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-pdf-icon' data-icon='pdf-download' viewBox='0 0 384 512' width='12' height='16' fill='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 4.5px;'><path d='M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zm-22.6 22.7c2.1 2.1 3.5 4.6 4.2 7.4H256V32.5c2.8.7 5.3 2.1 7.4 4.2l83.9 83.9zM336 480H48c-8.8 0-16-7.2-16-16V48c0-8.8 7.2-16 16-16h176v104c0 13.3 10.7 24 24 24h104v304c0 8.8-7.2 16-16 16zm-22-171.2c-13.5-13.3-55-9.2-73.7-6.7-21.2-12.8-35.2-30.4-45.1-56.6 4.3-18 12-47.2 6.4-64.9-4.4-28.1-39.7-24.7-44.6-6.8-5 18.3-.3 44.4 8.4 77.8-11.9 28.4-29.7 66.9-42.1 88.6-20.8 10.7-54.1 29.3-58.8 52.4-3.5 16.8 22.9 39.4 53.1 6.4 9.1-9.9 19.3-24.8 31.3-45.5 26.7-8.8 56.1-19.8 82-24 21.9 12 47.6 19.9 64.6 19.9 27.7.1 28.9-30.2 18.5-40.6zm-229.2 89c5.9-15.9 28.6-34.4 35.5-40.8-22.1 35.3-35.5 41.5-35.5 40.8zM180 175.5c8.7 0 7.8 37.5 2.1 47.6-5.2-16.3-5-47.6-2.1-47.6zm-28.4 159.3c11.3-19.8 21-43.2 28.8-63.7 9.7 17.7 22.1 31.7 35.1 41.5-24.3 4.7-45.4 15.1-63.9 22.2zm153.4-5.9s-5.8 7-43.5-9.1c41-3 47.7 6.4 43.5 9.1z'/></svg> <span class='browzine-web-link-text'>Download PDF (via Unpaywall)</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Download PDF (via Unpaywall)");
      expect(template).toContain("http://jaha.org.ro/index.php/JAHA/article/download/142/119");
      expect(template).toContain("data-icon='pdf-download'");
    });

    it("should apply the articlePDFDownloadViaUnpaywallText config property", function() {
      browzine.articlePDFDownloadViaUnpaywallText = "Download PDF";

      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "open (via free pdf)",
          "host_type": "publisher",
          "is_best": true,
          "license": "cc-by-nc-nd",
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2019-10-11T20:52:04.790279",
          "url": "http://jaha.org.ro/index.php/JAHA/article/download/142/119-do-not-use",
          "url_for_landing_page": "https://doi.org/10.14795/j.v2i4.142",
          "url_for_pdf": "http://jaha.org.ro/index.php/JAHA/article/download/142/119",
          "version": "publishedVersion"
        }
      };

      var unpaywallArticlePDFUrl = primo.getUnpaywallArticlePDFUrl(response);
      var template = primo.unpaywallArticlePDFTemplate(unpaywallArticlePDFUrl);

      expect(template).toContain("Download PDF");
      expect(template).not.toContain("Download PDF (via Unpaywall)");
    });
  });

  describe("primo model unpaywallArticleLinkTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articleLinkViaUnpaywallText;
    });

    afterEach(function() {
      delete browzine.articleLinkViaUnpaywallText;
    });

    it("should build an unpaywall article link template", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "oa journal (via observed oa rate)",
          "host_type": "publisher",
          "is_best": true,
          "license": null,
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2020-02-22T00:58:09.389993",
          "url": "https://doi.org/10.1098/rstb.1986.0056-do-not-use",
          "url_for_landing_page": "https://doi.org/10.1098/rstb.1986.0056",
          "url_for_pdf": null,
          "version": "publishedVersion"
        }
      };

      var unpaywallArticleLinkUrl = primo.getUnpaywallArticleLinkUrl(response);
      var template = primo.unpaywallArticleLinkTemplate(unpaywallArticleLinkUrl);

      expect(unpaywallArticleLinkUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='unpaywall-article-link' href='https://doi.org/10.1098/rstb.1986.0056' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-article-link-icon' data-icon='article-link' viewBox='0 0 384 512' width='12' height='16' fill='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 4.5px;'><path d='M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zm-22.6 22.7c2.1 2.1 3.5 4.6 4.2 7.4H256V32.5c2.8.7 5.3 2.1 7.4 4.2l83.9 83.9zM336 480H48c-8.8 0-16-7.2-16-16V48c0-8.8 7.2-16 16-16h176v104c0 13.3 10.7 24 24 24h104v304c0 8.8-7.2 16-16 16zm-48-244v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm0 64v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm0 64v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12z'></path></svg> <span class='browzine-article-link-text'>Read Article (via Unpaywall)</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Read Article (via Unpaywall)");
      expect(template).toContain("https://doi.org/10.1098/rstb.1986.0056");
      expect(template).toContain("data-icon='article-link'");
    });

    it("should apply the articlePDFDownloadViaUnpaywallText config property", function() {
      browzine.articleLinkViaUnpaywallText = "Read Article";

      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "oa journal (via observed oa rate)",
          "host_type": "publisher",
          "is_best": true,
          "license": null,
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2020-02-22T00:58:09.389993",
          "url": "https://doi.org/10.1098/rstb.1986.0056-do-not-use",
          "url_for_landing_page": "https://doi.org/10.1098/rstb.1986.0056",
          "url_for_pdf": null,
          "version": "publishedVersion"
        }
      };

      var unpaywallArticleLinkUrl = primo.getUnpaywallArticleLinkUrl(response);
      var template = primo.unpaywallArticleLinkTemplate(unpaywallArticleLinkUrl);

      expect(template).toContain("Read Article");
      expect(template).not.toContain("Read Article (via Unpaywall)");
    });
  });

  describe("primo model unpaywallManuscriptPDFTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articleAcceptedManuscriptPDFViaUnpaywallText;
    });

    afterEach(function() {
      delete browzine.articleAcceptedManuscriptPDFViaUnpaywallText;
    });

    it("should build an unpaywall manuscript article pdf template", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": "e32e740fde0998433a4",
          "evidence": "oa repository (via OAI-PMH doi match)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc0",
          "pmh_id": "oai:diposit.ub.edu:2445/147225",
          "repository_institution": "Universitat de Barcelona - Dipòsit Digital de la Universitat de Barcelona",
          "updated": "2020-02-20T17:30:21.829852",
          "url": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf-do-not-use",
          "url_for_landing_page": "http://hdl.handle.net/2445/147225",
          "url_for_pdf": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf",
          "version": "acceptedVersion"
        }
      };

      var unpaywallManuscriptArticlePDFUrl = primo.getUnpaywallManuscriptArticlePDFUrl(response);
      var template = primo.unpaywallManuscriptPDFTemplate(unpaywallManuscriptArticlePDFUrl);

      expect(unpaywallManuscriptArticlePDFUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='unpaywall-manuscript-article-pdf-link' href='http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-pdf-icon' data-icon='pdf-download' viewBox='0 0 384 512' width='12' height='16' fill='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 4.5px;'><path d='M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zm-22.6 22.7c2.1 2.1 3.5 4.6 4.2 7.4H256V32.5c2.8.7 5.3 2.1 7.4 4.2l83.9 83.9zM336 480H48c-8.8 0-16-7.2-16-16V48c0-8.8 7.2-16 16-16h176v104c0 13.3 10.7 24 24 24h104v304c0 8.8-7.2 16-16 16zm-22-171.2c-13.5-13.3-55-9.2-73.7-6.7-21.2-12.8-35.2-30.4-45.1-56.6 4.3-18 12-47.2 6.4-64.9-4.4-28.1-39.7-24.7-44.6-6.8-5 18.3-.3 44.4 8.4 77.8-11.9 28.4-29.7 66.9-42.1 88.6-20.8 10.7-54.1 29.3-58.8 52.4-3.5 16.8 22.9 39.4 53.1 6.4 9.1-9.9 19.3-24.8 31.3-45.5 26.7-8.8 56.1-19.8 82-24 21.9 12 47.6 19.9 64.6 19.9 27.7.1 28.9-30.2 18.5-40.6zm-229.2 89c5.9-15.9 28.6-34.4 35.5-40.8-22.1 35.3-35.5 41.5-35.5 40.8zM180 175.5c8.7 0 7.8 37.5 2.1 47.6-5.2-16.3-5-47.6-2.1-47.6zm-28.4 159.3c11.3-19.8 21-43.2 28.8-63.7 9.7 17.7 22.1 31.7 35.1 41.5-24.3 4.7-45.4 15.1-63.9 22.2zm153.4-5.9s-5.8 7-43.5-9.1c41-3 47.7 6.4 43.5 9.1z'/></svg> <span class='browzine-web-link-text'>Download PDF (Accepted Manuscript via Unpaywall)</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Download PDF (Accepted Manuscript via Unpaywall)");
      expect(template).toContain("http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf");
      expect(template).toContain("data-icon='pdf-download'");
    });

    it("should apply the articleAcceptedManuscriptPDFViaUnpaywallText config property", function() {
      browzine.articleAcceptedManuscriptPDFViaUnpaywallText = "Download PDF";

      var response = {
        "best_oa_location": {
          "endpoint_id": "e32e740fde0998433a4",
          "evidence": "oa repository (via OAI-PMH doi match)",
          "host_type": "repository",
          "is_best": true,
          "license": "cc0",
          "pmh_id": "oai:diposit.ub.edu:2445/147225",
          "repository_institution": "Universitat de Barcelona - Dipòsit Digital de la Universitat de Barcelona",
          "updated": "2020-02-20T17:30:21.829852",
          "url": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf-do-not-use",
          "url_for_landing_page": "http://hdl.handle.net/2445/147225",
          "url_for_pdf": "http://diposit.ub.edu/dspace/bitstream/2445/147225/1/681991.pdf",
          "version": "acceptedVersion"
        }
      };

      var unpaywallManuscriptArticlePDFUrl = primo.getUnpaywallManuscriptArticlePDFUrl(response);
      var template = primo.unpaywallManuscriptPDFTemplate(unpaywallManuscriptArticlePDFUrl);

      expect(template).toContain("Download PDF");
      expect(template).not.toContain("Download PDF (Accepted Manuscript via Unpaywall)");
    });
  });

  describe("primo model unpaywallManuscriptLinkTemplate method >", function() {
    beforeEach(function() {
      delete browzine.articleAcceptedManuscriptArticleLinkViaUnpaywallText;
    });

    afterEach(function() {
      delete browzine.articleAcceptedManuscriptArticleLinkViaUnpaywallText;
    });

    it("should build an unpaywall manuscript article link template", function() {
      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "oa repository (via pmcid lookup)",
          "host_type": "repository",
          "is_best": true,
          "license": null,
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2020-02-22T01:10:19.539950",
          "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472-do-not-use",
          "url_for_landing_page": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472",
          "url_for_pdf": null,
          "version": "acceptedVersion"
        }
      };

      var unpaywallManuscriptArticleLinkUrl = primo.getUnpaywallManuscriptArticleLinkUrl(response);
      var template = primo.unpaywallManuscriptLinkTemplate(unpaywallManuscriptArticleLinkUrl);

      expect(unpaywallManuscriptArticleLinkUrl).toBeDefined();

      expect(template).toBeDefined();

      expect(template).toEqual("<div class='browzine' style='line-height: 1.4em; margin-right: 4.5em;'><a class='unpaywall-manuscript-article-link' href='https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472' target='_blank' onclick='browzine.primo.transition(event, this)'><svg xmlns='http://www.w3.org/2000/svg' class='browzine-article-link-icon' data-icon='article-link' viewBox='0 0 384 512' width='12' height='16' fill='#aaaaaa' aria-hidden='true' focusable='false' style='margin-bottom: -3px; margin-right: 4.5px;'><path d='M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zm-22.6 22.7c2.1 2.1 3.5 4.6 4.2 7.4H256V32.5c2.8.7 5.3 2.1 7.4 4.2l83.9 83.9zM336 480H48c-8.8 0-16-7.2-16-16V48c0-8.8 7.2-16 16-16h176v104c0 13.3 10.7 24 24 24h104v304c0 8.8-7.2 16-16 16zm-48-244v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm0 64v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm0 64v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12z'></path></svg> <span class='browzine-article-link-text'>Read Article (Accepted Manuscript via Unpaywall)</span> <md-icon md-svg-icon='primo-ui:open-in-new' class='md-primoExplore-theme' aria-hidden='true' style='height: 15px; width: 15px; min-height: 15px; min-width: 15px; margin-top: -2px;'><svg width='100%' height='100%' viewBox='0 0 24 24' y='504' xmlns='http://www.w3.org/2000/svg' fit='' preserveAspectRatio='xMidYMid meet' focusable='false'><path d='M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z'></path></svg></md-icon></a></div>");

      expect(template).toContain("Read Article (Accepted Manuscript via Unpaywall)");
      expect(template).toContain("https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6041472");
      expect(template).toContain("data-icon='article-link'");
    });

    it("should apply the articleAcceptedManuscriptArticleLinkViaUnpaywallText config property", function() {
      browzine.articleAcceptedManuscriptArticleLinkViaUnpaywallText = "Read Article";

      var response = {
        "best_oa_location": {
          "endpoint_id": null,
          "evidence": "oa journal (via observed oa rate)",
          "host_type": "publisher",
          "is_best": true,
          "license": null,
          "pmh_id": null,
          "repository_institution": null,
          "updated": "2020-02-22T00:58:09.389993",
          "url": "https://doi.org/10.1098/rstb.1986.0056-do-not-use",
          "url_for_landing_page": "https://doi.org/10.1098/rstb.1986.0056",
          "url_for_pdf": null,
          "version": "publishedVersion"
        }
      };

      var unpaywallManuscriptArticleLinkUrl = primo.getUnpaywallManuscriptArticleLinkUrl(response);
      var template = primo.unpaywallManuscriptLinkTemplate(unpaywallManuscriptArticleLinkUrl);

      expect(template).toContain("Read Article");
      expect(template).not.toContain("Read Article (Accepted Manuscript via Unpaywall)");
    });
  });

  describe("primo model isUnpaywallEnabled method >", function() {
    beforeEach(function() {
      delete browzine.articlePDFDownloadViaUnpaywallEnabled;
      delete browzine.articleLinkViaUnpaywallEnabled;
      delete browzine.articleAcceptedManuscriptPDFViaUnpaywallEnabled;
      delete browzine.articleAcceptedManuscriptArticleLinkViaUnpaywallEnabled;
    });

    it("should validate unpaywall is disabled when none of the enabled flags are set", function() {
      expect(primo.isUnpaywallEnabled()).toEqual(undefined);
    });

    it("should validate unpaywall is enabled when all of the enabled flags are set", function() {
      browzine.articlePDFDownloadViaUnpaywallEnabled = true;
      browzine.articleLinkViaUnpaywallEnabled = true;
      browzine.articleAcceptedManuscriptPDFViaUnpaywallEnabled = true;
      browzine.articleAcceptedManuscriptArticleLinkViaUnpaywallEnabled = true;

      expect(primo.isUnpaywallEnabled()).toEqual(true);
    });

    it("should validate unpaywall is enabled when only articlePDFDownloadViaUnpaywallEnabled is set", function() {
      browzine.articlePDFDownloadViaUnpaywallEnabled = true;
      expect(primo.isUnpaywallEnabled()).toEqual(true);
    });

    it("should validate unpaywall is enabled when only articleLinkViaUnpaywallEnabled is set", function() {
      browzine.articleLinkViaUnpaywallEnabled = true;
      expect(primo.isUnpaywallEnabled()).toEqual(true);
    });

    it("should validate unpaywall is enabled when only articleAcceptedManuscriptPDFViaUnpaywallEnabled is set", function() {
      browzine.articleAcceptedManuscriptPDFViaUnpaywallEnabled = true;
      expect(primo.isUnpaywallEnabled()).toEqual(true);
    });

    it("should validate unpaywall is enabled when only articleAcceptedManuscriptArticleLinkViaUnpaywallEnabled is set", function() {
      browzine.articleAcceptedManuscriptArticleLinkViaUnpaywallEnabled = true;
      expect(primo.isUnpaywallEnabled()).toEqual(true);
    });
  });

  describe("primo model iconColor customization >", function() {
    var directToPDFUrl = "https://develop.browzine.com/libraries/XXX/articles/55134408/full-text-file";
    var articleLinkUrl = "https://develop.browzine.com/libraries/XXX/articles/55134408";
    var articleRetractionUrl = "https://develop.libkey.io/libraries/1252/10.1155/2019/5730746";
    var browzineWebLink = "https://browzine.com/libraries/XXX/journals/10292";

    var journalScope = {
      result: {
        pnx: {
          display: {
            type: ["journal"]
          },

          addata: {
            issn: ["0028-4793"]
          }
        }
      }
    };

    beforeEach(function() {
      delete browzine.iconColor;
    });

    afterEach(function() {
      delete browzine.iconColor;
    });

    it("should default the icons to #aaaaaa when iconColor is not set", function() {
      expect(primo.directToPDFTemplate(directToPDFUrl)).toContain("fill='#aaaaaa'");
      expect(primo.articleLinkTemplate(articleLinkUrl)).toContain("fill='#aaaaaa'");
      expect(primo.browzineWebLinkTemplate(journalScope, browzineWebLink)).toContain("fill='#aaaaaa'");
    });

    it("should apply a custom iconColor to the pdf icon", function() {
      browzine.iconColor = "#2659ab";

      var template = primo.directToPDFTemplate(directToPDFUrl);

      expect(template).toContain("data-icon='pdf-download'");
      expect(template).toContain("fill='#2659ab'");
      expect(template).not.toContain("#aaaaaa");
    });

    it("should apply a custom iconColor to the article link icon", function() {
      browzine.iconColor = "#2659ab";

      var template = primo.articleLinkTemplate(articleLinkUrl);

      expect(template).toContain("data-icon='article-link'");
      expect(template).toContain("fill='#2659ab'");
      expect(template).not.toContain("#aaaaaa");
    });

    it("should apply a custom iconColor to both the fill and the stroke of the book icon", function() {
      browzine.iconColor = "#2659ab";

      var template = primo.browzineWebLinkTemplate(journalScope, browzineWebLink);

      expect(template).toContain("data-icon='open-book'");
      expect(template).toContain("fill='#2659ab'");
      expect(template).toContain("stroke='#2659ab'");
      expect(template).not.toContain("#aaaaaa");
    });

    it("should keep the retraction watch icon red regardless of iconColor", function() {
      browzine.iconColor = "#2659ab";

      var template = primo.retractionWatchLinkTemplate(articleRetractionUrl);

      expect(template).toContain("data-icon='retraction-watch'");
      expect(template).toContain("fill='#EB0000'");
      expect(template).not.toContain("#2659ab");
    });
  });
});
